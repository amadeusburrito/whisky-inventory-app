package com.stillroom.inventory.web

import com.stillroom.inventory.whisky.Whisky
import com.stillroom.inventory.whisky.WhiskyCategory
import com.stillroom.inventory.whisky.WhiskyForm
import com.stillroom.inventory.whisky.WhiskyService
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.DeleteMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PatchMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController
import java.net.URI

data class BottleChangeRequest(
    val change: Int,
)

@RestController
@RequestMapping("/api/whiskies")
class WhiskyApiController(private val whiskyService: WhiskyService) {
    @GetMapping
    fun list(
        @RequestParam(defaultValue = "") search: String,
        @RequestParam(required = false) category: WhiskyCategory?,
    ): List<Whisky> = whiskyService.find(search, category)

    @GetMapping("/{id}")
    fun get(@PathVariable id: Long): Whisky = whiskyService.findById(id)

    @PostMapping
    fun create(@Valid @RequestBody form: WhiskyForm): ResponseEntity<Whisky> {
        val whisky = whiskyService.create(form)
        return ResponseEntity.created(URI.create("/api/whiskies/${whisky.id}")).body(whisky)
    }

    @PatchMapping("/{id}/bottles")
    fun changeBottles(
        @PathVariable id: Long,
        @Valid @RequestBody request: BottleChangeRequest,
    ): Whisky = whiskyService.changeBottles(id, request.change)

    @DeleteMapping("/{id}")
    fun delete(@PathVariable id: Long): ResponseEntity<Unit> {
        whiskyService.delete(id)
        return ResponseEntity.noContent().build()
    }
}
