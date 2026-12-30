package com.stillroom.inventory

import com.fasterxml.jackson.databind.ObjectMapper
import com.stillroom.inventory.web.BottleChangeRequest
import com.stillroom.inventory.whisky.Whisky
import com.stillroom.inventory.whisky.WhiskyCategory
import com.stillroom.inventory.whisky.WhiskyRepository
import org.hamcrest.Matchers.equalTo
import org.hamcrest.Matchers.hasSize
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.http.MediaType
import org.springframework.test.context.TestPropertySource
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.status
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.view

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(
    properties = [
        "spring.datasource.url=jdbc:h2:mem:stillroom-test;DB_CLOSE_DELAY=-1",
        "spring.jpa.hibernate.ddl-auto=create-drop",
    ],
)
class WhiskyApiControllerTest @Autowired constructor(
    private val mockMvc: MockMvc,
    private val repository: WhiskyRepository,
    private val objectMapper: ObjectMapper,
) {
    @BeforeEach
    fun clearInventory() {
        repository.deleteAll()
    }

    @Test
    fun `inventory dashboard renders`() {
        mockMvc.perform(get("/"))
            .andExpect(status().isOk)
            .andExpect(view().name("index"))
    }

    @Test
    fun `search and category filters return matching whiskies`() {
        repository.save(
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
        )
        repository.save(
            Whisky(
                bottleName = "Copper Still",
                distillery = "Red Clay Works",
                yearReleased = 2024,
                yearDistilled = 2022,
                age = 2,
                abv = 50.0,
                region = "Kentucky, USA",
                category = WhiskyCategory.BOURBON,
                bottles = 3,
            ),
        )

        mockMvc.perform(get("/api/whiskies").param("search", "highland").param("category", "SCOTCH"))
            .andExpect(status().isOk)
            .andExpect(jsonPath("$", hasSize<Any>(1)))
            .andExpect(jsonPath("$[0].bottleName", equalTo("Highland Reserve")))
    }

    @Test
    fun `bottle adjustments never reduce stock below zero`() {
        val whisky = repository.save(
            Whisky(
                bottleName = "Quiet Garden",
                distillery = "Mizunara House",
                yearReleased = 2023,
                yearDistilled = 2015,
                age = 8,
                abv = 43.0,
                region = "Nagano, Japan",
                category = WhiskyCategory.JAPANESE,
                bottles = 0,
            ),
        )

        mockMvc.perform(
            patch("/api/whiskies/${whisky.id}/bottles")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(BottleChangeRequest(change = -1))),
        )
            .andExpect(status().isOk)
            .andExpect(jsonPath("$.bottles", equalTo(0)))
    }
}
