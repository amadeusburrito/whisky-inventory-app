package com.stillroom.inventory.whisky

import org.springframework.boot.CommandLineRunner
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

@Configuration
class WhiskyDataInitializer {
    @Bean
    fun seedInventory(repository: WhiskyRepository) = CommandLineRunner {
        if (repository.count() == 0L) {
            repository.saveAll(
                listOf(
                    Whisky(
                        bottleName = "Highland Reserve",
                        distillery = "North Glen Distillery",
                        yearReleased = 2019,
                        yearDistilled = 2007,
                        age = 12,
                        abv = 46.0,
                        region = "Speyside, Scotland",
                        category = WhiskyCategory.SCOTCH,
                        bottles = 4,
                    ),
                    Whisky(
                        bottleName = "Smoky Coast",
                        distillery = "Harbor & Heather",
                        yearReleased = 2021,
                        yearDistilled = 2009,
                        age = 12,
                        abv = 48.0,
                        region = "Islay, Scotland",
                        category = WhiskyCategory.SCOTCH,
                        bottles = 2,
                    ),
                    Whisky(
                        bottleName = "Copper Still No. 8",
                        distillery = "Red Clay Works",
                        yearReleased = 2024,
                        yearDistilled = 2022,
                        age = 2,
                        abv = 50.0,
                        region = "Kentucky, USA",
                        category = WhiskyCategory.BOURBON,
                        bottles = 6,
                    ),
                    Whisky(
                        bottleName = "Maple Ridge Rye",
                        distillery = "Old Mill Spirits",
                        yearReleased = 2020,
                        yearDistilled = 2015,
                        age = 5,
                        abv = 45.0,
                        region = "Vermont, USA",
                        category = WhiskyCategory.RYE,
                        bottles = 1,
                    ),
                    Whisky(
                        bottleName = "Quiet Garden",
                        distillery = "Mizunara House",
                        yearReleased = 2023,
                        yearDistilled = 2015,
                        age = 8,
                        abv = 43.0,
                        region = "Nagano, Japan",
                        category = WhiskyCategory.JAPANESE,
                        bottles = 3,
                    ),
                    Whisky(
                        bottleName = "Amber Orchard",
                        distillery = "North Glen Distillery",
                        yearReleased = 2025,
                        yearDistilled = 2013,
                        age = 12,
                        abv = 46.0,
                        region = "Highlands, Scotland",
                        category = WhiskyCategory.SCOTCH,
                        bottles = 2,
                    ),
                ),
            )
        }
    }
}
