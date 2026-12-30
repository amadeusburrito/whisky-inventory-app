package com.stillroom.inventory

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication

@SpringBootApplication
class StillroomApplication

fun main(args: Array<String>) {
    runApplication<StillroomApplication>(*args)
}
