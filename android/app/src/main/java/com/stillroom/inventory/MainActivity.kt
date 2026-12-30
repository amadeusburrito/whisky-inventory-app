package com.stillroom.inventory

import android.app.Activity
import android.app.AlertDialog
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.text.Editable
import android.text.InputType
import android.text.TextWatcher
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.EditText
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.Spinner
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {
    private val categories = listOf("All", "Scotch", "Bourbon", "Rye", "Japanese")
    private val inventory = mutableListOf(
        Whisky("Highland Reserve", "North Glen Distillery", 2019, 2007, 12, 46.0, "Speyside, Scotland", "Scotch", 4, Color.rgb(180, 134, 78)),
        Whisky("Smoky Coast", "Harbor & Heather", 2021, 2009, 12, 48.0, "Islay, Scotland", "Scotch", 2, Color.rgb(115, 130, 120)),
        Whisky("Copper Still No. 8", "Red Clay Works", 2024, 2022, 2, 50.0, "Kentucky, USA", "Bourbon", 6, Color.rgb(167, 93, 62)),
        Whisky("Maple Ridge Rye", "Old Mill Spirits", 2020, 2015, 5, 45.0, "Vermont, USA", "Rye", 1, Color.rgb(155, 128, 85)),
        Whisky("Quiet Garden", "Mizunara House", 2023, 2015, 8, 43.0, "Nagano, Japan", "Japanese", 3, Color.rgb(131, 145, 123)),
        Whisky("Amber Orchard", "North Glen Distillery", 2025, 2013, 12, 46.0, "Highlands, Scotland", "Scotch", 2, Color.rgb(183, 125, 73))
    )
    private var selectedCategory = "All"
    private var searchQuery = ""
    private lateinit var statsRow: LinearLayout
    private lateinit var filtersRow: LinearLayout
    private lateinit var collectionColumn: LinearLayout
    private lateinit var searchField: EditText

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = BACKGROUND
        window.navigationBarColor = BACKGROUND
        window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
        setContentView(buildScreen())
        updateDisplay()
    }

    private fun buildScreen(): View {
        val page = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(12), dp(20), dp(24))
        }

        val scroll = ScrollView(this).apply {
            isFillViewport = true
            addView(page)
        }

        val header = LinearLayout(this).apply {
            gravity = Gravity.CENTER_VERTICAL
            orientation = LinearLayout.HORIZONTAL
        }
        header.addView(label("S  stillroom", 20, INK, true), LinearLayout.LayoutParams(0, dp(52), 1f))
        header.addView(label("YOUR PRIVATE CELLAR", 10, MUTED, true))
        page.addView(header)

        page.addView(label("THE COLLECTION", 11, GREEN, true, top = 24))
        page.addView(label("A good one,\nkept close.", 34, INK, true, top = 8))
        page.addView(label("A considered record of what you have, and what you love.", 14, MUTED, top = 8))

        statsRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, dp(20), 0, dp(12))
        }
        page.addView(statsRow)

        val collectionHeader = LinearLayout(this).apply {
            gravity = Gravity.CENTER_VERTICAL
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, dp(16), 0, dp(12))
        }
        collectionHeader.addView(label("On the shelf", 24, INK, true), LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
        collectionHeader.addView(actionButton("+ Add a bottle") { showAddDialog() })
        page.addView(collectionHeader)

        searchField = EditText(this).apply {
            hint = "Search your collection"
            setSingleLine(true)
            inputType = InputType.TYPE_CLASS_TEXT
            setTextColor(INK)
            setHintTextColor(MUTED)
            textSize = 15f
            setPadding(dp(14), 0, dp(14), 0)
            background = rounded(SURFACE, 12)
            addTextChangedListener(object : TextWatcher {
                override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
                override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                    searchQuery = s?.toString()?.trim()?.lowercase().orEmpty()
                    updateDisplay()
                }
                override fun afterTextChanged(s: Editable?) = Unit
            })
        }
        page.addView(searchField, LinearLayout.LayoutParams(-1, dp(48)))

        val filtersScroll = HorizontalScrollView(this).apply {
            isHorizontalScrollBarEnabled = false
            setPadding(0, dp(12), 0, dp(12))
        }
        filtersRow = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        filtersScroll.addView(filtersRow)
        page.addView(filtersScroll)

        collectionColumn = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }
        page.addView(collectionColumn)
        page.addView(label("A little patience makes for a better pour.", 12, MUTED, top = 22))
        return scroll
    }

    private fun updateDisplay() {
        if (!::statsRow.isInitialized) return
        val bottleCount = inventory.sumOf { it.bottles }
        val lowStockCount = inventory.count { it.isLowStock }
        statsRow.removeAllViews()
        listOf(
            statCard("BOTTLES ON HAND", bottleCount.toString(), "Across your collection"),
            statCard("EXPRESSIONS", inventory.size.toString(), "Distinct bottles"),
            statCard("RUNNING LOW", lowStockCount.toString(), "Two or fewer", true)
        ).forEach { card ->
            statsRow.addView(card, LinearLayout.LayoutParams(0, -2, 1f).apply {
                marginEnd = dp(5)
                marginStart = dp(5)
            })
        }

        filtersRow.removeAllViews()
        categories.forEach { category ->
            val selected = category == selectedCategory
            val chip = actionButton(category) {
                selectedCategory = category
                updateDisplay()
            }.apply {
                textSize = 13f
                setTextColor(if (selected) Color.WHITE else GREEN)
                background = rounded(if (selected) GREEN else SURFACE, 24)
                setPadding(dp(14), 0, dp(14), 0)
            }
            filtersRow.addView(chip, LinearLayout.LayoutParams(-2, dp(38)).apply {
                marginEnd = dp(8)
            })
        }

        val visible = inventory.filter { whisky ->
            val matchesCategory = selectedCategory == "All" || whisky.category == selectedCategory
            val searchable = listOf(
                whisky.bottleName,
                whisky.distillery,
                whisky.region,
                whisky.category,
                whisky.yearReleased.toString(),
                whisky.yearDistilled.toString(),
                whisky.age.toString(),
                whisky.abv.toString()
            ).joinToString(" ").lowercase()
            matchesCategory && (searchQuery.isEmpty() || searchable.contains(searchQuery))
        }
        collectionColumn.removeAllViews()
        collectionColumn.addView(label(
            "${visible.size} ${if (visible.size == 1) "expression" else "expressions"} in view",
            13,
            MUTED,
            bottom = 10
        ))
        if (visible.isEmpty()) {
            collectionColumn.addView(label("Nothing on this shelf yet.\nTry another search, or add an expression to your collection.", 15, MUTED, bottom = 14))
            collectionColumn.addView(actionButton("Add your first bottle") { showAddDialog() })
        } else {
            visible.forEach { collectionColumn.addView(whiskyCard(it)) }
        }
    }

    private fun statCard(title: String, value: String, detail: String, highlight: Boolean = false): View {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(10), dp(12), dp(8), dp(12))
            background = rounded(if (highlight) PALE_AMBER else SURFACE, 12)
        }
        card.addView(label(title, 9, if (highlight) AMBER else MUTED, true))
        card.addView(label(value, 24, if (highlight) AMBER else INK, true, top = 5))
        card.addView(label(detail, 10, MUTED, top = 3))
        return card
    }

    private fun whiskyCard(whisky: Whisky): View {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(12), dp(12), dp(12), dp(12))
            background = rounded(SURFACE, 14)
        }
        val bottle = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            background = rounded(whisky.accentColor, 10)
        }
        bottle.addView(label("STILLROOM", 8, Color.WHITE, true))
        bottle.addView(label(whisky.bottleName, 11, Color.WHITE, true, top = 5))
        bottle.addView(label(whisky.region.substringBefore(",").uppercase(), 8, Color.WHITE, top = 5))
        card.addView(bottle, LinearLayout.LayoutParams(dp(82), dp(106)).apply {
            marginEnd = dp(12)
        })

        val details = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        details.addView(label(whisky.category.uppercase(), 9, GREEN, true))
        details.addView(label(whisky.bottleName, 17, INK, true, top = 4))
        details.addView(label("${whisky.distillery}  ·  ${whisky.region}", 11, MUTED, top = 3))
        details.addView(label("Age ${whisky.age} years  ·  ${whisky.abv}% ABV", 11, MUTED, top = 5))
        details.addView(label("Distilled ${whisky.yearDistilled}  ·  Released ${whisky.yearReleased}", 11, MUTED, top = 3))

        val stockRow = LinearLayout(this).apply {
            gravity = Gravity.CENTER_VERTICAL
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, dp(8), 0, 0)
        }
        val stockLabel = if (whisky.bottles == 0) "OUT OF STOCK" else if (whisky.isLowStock) "LOW STOCK" else "IN THE CELLAR"
        stockRow.addView(label("$stockLabel  ·  ${whisky.bottles} ${if (whisky.bottles == 1) "bottle" else "bottles"}", 10, if (whisky.isLowStock) AMBER else GREEN, true), LinearLayout.LayoutParams(0, -2, 1f))
        stockRow.addView(quantityButton("-", "Remove one ${whisky.bottleName}", whisky.bottles == 0) {
            whisky.changeBottles(-1)
            updateDisplay()
        })
        stockRow.addView(quantityButton("+", "Add one ${whisky.bottleName}", false) {
            whisky.changeBottles(1)
            updateDisplay()
        })
        details.addView(stockRow)
        card.addView(details, LinearLayout.LayoutParams(0, -2, 1f))
        return card.apply {
            val params = LinearLayout.LayoutParams(-1, -2)
            params.bottomMargin = dp(10)
            layoutParams = params
        }
    }

    private fun quantityButton(text: String, description: String, disabled: Boolean, onClick: () -> Unit): Button {
        return actionButton(text, onClick).apply {
            contentDescription = description
            isEnabled = !disabled
            textSize = 18f
            setTextColor(if (disabled) MUTED else GREEN)
            background = rounded(PALE_GREEN, 8)
            setPadding(dp(10), 0, dp(10), 0)
        }
    }

    private fun showAddDialog() {
        val form = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(8), dp(20), dp(4))
        }
        val formScroll = ScrollView(this).apply { addView(form) }
        val distillery = formField(form, "DISTILLERY", "e.g. North Glen Distillery")
        val bottleName = formField(form, "BOTTLE NAME", "e.g. Highland Reserve")
        val yearReleased = formField(form, "YEAR RELEASED", "e.g. 2019", InputType.TYPE_CLASS_NUMBER)
        val yearDistilled = formField(form, "YEAR DISTILLED", "e.g. 2007", InputType.TYPE_CLASS_NUMBER)
        val age = formField(form, "AGE (YEARS)", "e.g. 12", InputType.TYPE_CLASS_NUMBER)
        val abv = formField(form, "ABV (%)", "e.g. 46.0", InputType.TYPE_CLASS_NUMBER or InputType.TYPE_NUMBER_FLAG_DECIMAL)
        val region = formField(form, "REGION", "e.g. Speyside, Scotland")
        form.addView(label("STYLE", 11, MUTED, true, top = 12))
        val category = Spinner(this)
        category.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_dropdown_item, categories.drop(1))
        form.addView(category, LinearLayout.LayoutParams(-1, dp(48)))
        val quantity = formField(form, "BOTTLES ON HAND", "1", InputType.TYPE_CLASS_NUMBER)

        val dialog = AlertDialog.Builder(this)
            .setTitle("Add an expression")
            .setView(formScroll)
            .setNegativeButton("Cancel", null)
            .setPositiveButton("Add to collection", null)
            .create()
        dialog.setOnShowListener {
            dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener {
                val released = yearReleased.text.toString().trim().toIntOrNull()
                val distilled = yearDistilled.text.toString().trim().toIntOrNull()
                val ageValue = age.text.toString().trim().toIntOrNull()
                val abvValue = abv.text.toString().trim().toDoubleOrNull()
                val bottleCount = quantity.text.toString().trim().toIntOrNull()
                val missing = listOf(distillery, bottleName, yearReleased, yearDistilled, age, abv, region, quantity)
                    .any { it.text.toString().isBlank() }
                val error = when {
                    missing -> "Complete all whisky details to continue."
                    released == null || distilled == null || ageValue == null || released < 1800 ||
                        distilled < 1800 || distilled > released || ageValue < 0 ||
                        abvValue == null || !abvValue.isFinite() || abvValue <= 0.0 || abvValue > 100.0 ->
                        "Check the years, age, and ABV values."
                    bottleCount == null || bottleCount < 0 ->
                        "Enter a whole number of bottles (zero or more)."
                    else -> null
                }
                if (error != null) {
                    Toast.makeText(this, error, Toast.LENGTH_SHORT).show()
                    return@setOnClickListener
                }

                inventory.add(0, Whisky(
                    bottleName.text.toString().trim(),
                    distillery.text.toString().trim(),
                    released!!,
                    distilled!!,
                    ageValue!!,
                    abvValue!!,
                    region.text.toString().trim(),
                    category.selectedItem.toString(),
                    bottleCount!!,
                    Color.rgb(120, 133, 111)
                ))
                selectedCategory = "All"
                searchQuery = ""
                searchField.setText("")
                updateDisplay()
                dialog.dismiss()
            }
        }
        dialog.show()
    }

    private fun formField(
        parent: LinearLayout,
        title: String,
        hintText: String,
        inputType: Int = InputType.TYPE_CLASS_TEXT
    ): EditText {
        parent.addView(label(title, 11, MUTED, true, top = 12))
        return EditText(this).apply {
            hint = hintText
            this.inputType = inputType
            textSize = 15f
            setTextColor(INK)
            setHintTextColor(MUTED)
            setPadding(0, 0, 0, 0)
            parent.addView(this, LinearLayout.LayoutParams(-1, dp(46)))
        }
    }

    private fun actionButton(text: String, onClick: () -> Unit): Button {
        return Button(this).apply {
            this.text = text
            isAllCaps = false
            textSize = 13f
            setTextColor(GREEN)
            background = rounded(PALE_GREEN, 10)
            setPadding(dp(12), 0, dp(12), 0)
            setOnClickListener { onClick() }
        }
    }

    private fun label(
        text: String,
        size: Int,
        color: Int,
        bold: Boolean = false,
        top: Int = 0,
        bottom: Int = 0
    ): TextView {
        return TextView(this).apply {
            this.text = text
            textSize = size.toFloat()
            setTextColor(color)
            if (bold) setTypeface(typeface, Typeface.BOLD)
            val params = LinearLayout.LayoutParams(-2, -2)
            params.topMargin = dp(top)
            params.bottomMargin = dp(bottom)
            layoutParams = params
        }
    }

    private fun rounded(color: Int, radius: Int): GradientDrawable {
        return GradientDrawable().apply {
            setColor(color)
            cornerRadius = dp(radius).toFloat()
        }
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    companion object {
        private val BACKGROUND = Color.rgb(246, 245, 241)
        private val SURFACE = Color.WHITE
        private val INK = Color.rgb(36, 42, 36)
        private val MUTED = Color.rgb(135, 138, 128)
        private val GREEN = Color.rgb(71, 93, 77)
        private val PALE_GREEN = Color.rgb(232, 237, 230)
        private val AMBER = Color.rgb(185, 133, 66)
        private val PALE_AMBER = Color.rgb(245, 237, 223)
    }
}
