package com.stillroom.inventory.whisky

import org.springframework.http.HttpStatus
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.server.ResponseStatusException

@Service
class WhiskyService(private val repository: WhiskyRepository) {
    @Transactional(readOnly = true)
    fun findAll(): List<Whisky> = repository.findAll()

    @Transactional(readOnly = true)
    fun find(search: String, category: WhiskyCategory?): List<Whisky> {
        val query = search.trim()
        return repository.findAll().filter { whisky ->
            (category == null || whisky.category == category) &&
                (query.isBlank() || listOf(
                    whisky.bottleName,
                    whisky.distillery,
                    whisky.region,
                    whisky.category.name,
                    whisky.yearReleased.toString(),
                    whisky.yearDistilled.toString(),
                    whisky.age.toString(),
                    whisky.abv.toString(),
                ).any { it.contains(query, ignoreCase = true) })
        }
    }

    @Transactional(readOnly = true)
    fun findById(id: Long): Whisky = repository.findById(id).orElseThrow {
        ResponseStatusException(HttpStatus.NOT_FOUND, "Whisky $id was not found.")
    }

    @Transactional
    fun create(form: WhiskyForm): Whisky {
        if (form.yearDistilled > form.yearReleased) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Distillation year cannot be after release year.",
            )
        }
        return repository.save(form.toEntity())
    }

    @Transactional
    fun changeBottles(id: Long, change: Int): Whisky {
        if (change == 0) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, "Bottle change cannot be zero.")
        }
        val whisky = findById(id)
        whisky.bottles = (whisky.bottles.toLong() + change)
            .coerceIn(0L, Int.MAX_VALUE.toLong())
            .toInt()
        return repository.save(whisky)
    }

    @Transactional
    fun delete(id: Long) {
        if (!repository.existsById(id)) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND, "Whisky $id was not found.")
        }
        repository.deleteById(id)
    }
}
