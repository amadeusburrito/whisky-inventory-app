package com.stillroom.inventory.whisky

import jakarta.validation.constraints.DecimalMax
import jakarta.validation.constraints.DecimalMin
import jakarta.validation.constraints.Max
import jakarta.validation.constraints.Min
import jakarta.validation.constraints.NotBlank

data class WhiskyForm(
    @field:NotBlank(message = "Enter a bottle name.")
    var bottleName: String = "",

    @field:NotBlank(message = "Enter a distillery.")
    var distillery: String = "",

    @field:Min(value = 1800, message = "Enter a valid release year.")
    @field:Max(value = 2100, message = "Enter a valid release year.")
    var yearReleased: Int = 0,

    @field:Min(value = 1800, message = "Enter a valid distillation year.")
    @field:Max(value = 2100, message = "Enter a valid distillation year.")
    var yearDistilled: Int = 0,

    @field:Min(value = 0, message = "Age cannot be negative.")
    var age: Int = 0,

    @field:DecimalMin(value = "0.0", inclusive = false, message = "ABV must be greater than 0.")
    @field:DecimalMax(value = "100.0", message = "ABV cannot exceed 100.")
    var abv: Double = 0.0,

    @field:NotBlank(message = "Enter a region.")
    var region: String = "",

    var category: WhiskyCategory = WhiskyCategory.SCOTCH,

    @field:Min(value = 0, message = "Bottle count cannot be negative.")
    var bottles: Int = 1,
) {
    fun toEntity(): Whisky = Whisky(
        bottleName = bottleName.trim(),
        distillery = distillery.trim(),
        yearReleased = yearReleased,
        yearDistilled = yearDistilled,
        age = age,
        abv = abv,
        region = region.trim(),
        category = category,
        bottles = bottles,
    )
}
