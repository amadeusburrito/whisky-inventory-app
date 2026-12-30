package com.stillroom.inventory.whisky

import org.springframework.data.jpa.repository.JpaRepository

interface WhiskyRepository : JpaRepository<Whisky, Long>
