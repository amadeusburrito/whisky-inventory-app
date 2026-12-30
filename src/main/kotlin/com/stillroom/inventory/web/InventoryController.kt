package com.stillroom.inventory.web

import com.stillroom.inventory.whisky.WhiskyCategory
import com.stillroom.inventory.whisky.WhiskyForm
import com.stillroom.inventory.whisky.WhiskyService
import jakarta.validation.Valid
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.validation.BindingResult
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.ModelAttribute
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.server.ResponseStatusException

@Controller
class InventoryController(private val whiskyService: WhiskyService) {
    @GetMapping("/")
    fun index(
        @RequestParam(defaultValue = "") search: String,
        @RequestParam(required = false) category: WhiskyCategory?,
        model: Model,
    ): String {
        populatePage(model, WhiskyForm(), search, category)
        return "index"
    }

    @PostMapping("/whiskies")
    fun addWhisky(
        @Valid @ModelAttribute("form") form: WhiskyForm,
        bindingResult: BindingResult,
        model: Model,
    ): String {
        if (form.yearDistilled > form.yearReleased) {
            bindingResult.rejectValue(
                "yearDistilled",
                "yearOrder",
                "Distillation year cannot be after release year.",
            )
        }
        if (bindingResult.hasErrors()) {
            populatePage(model, form, "", null)
            return "index"
        }

        try {
            whiskyService.create(form)
        } catch (exception: ResponseStatusException) {
            bindingResult.reject("whisky.invalid", exception.reason ?: "Check the whisky details.")
            populatePage(model, form, "", null)
            return "index"
        }
        return "redirect:/"
    }

    @PostMapping("/whiskies/{id}/bottles")
    fun changeBottles(
        @PathVariable id: Long,
        @RequestParam change: Int,
    ): String {
        whiskyService.changeBottles(id, change)
        return "redirect:/"
    }

    private fun populatePage(
        model: Model,
        form: WhiskyForm,
        search: String,
        category: WhiskyCategory?,
    ) {
        val allWhiskies = whiskyService.findAll()
        model.addAttribute("whiskies", whiskyService.find(search, category))
        model.addAttribute("categories", WhiskyCategory.entries)
        model.addAttribute("selectedCategory", category?.name ?: "")
        model.addAttribute("search", search)
        model.addAttribute("form", form)
        model.addAttribute("bottleCount", allWhiskies.sumOf { it.bottles })
        model.addAttribute("expressionCount", allWhiskies.size)
        model.addAttribute("lowStockCount", allWhiskies.count { it.isLowStock })
    }
}
