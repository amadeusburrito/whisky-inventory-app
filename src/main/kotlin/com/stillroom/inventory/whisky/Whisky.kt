package com.stillroom.inventory.whisky

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.EnumType
import jakarta.persistence.Enumerated
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table

@Entity
@Table(name = "whiskies")
class Whisky(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    @Column(nullable = false)
    var bottleName: String = "",

    @Column(nullable = false)
    var distillery: String = "",

    @Column(nullable = false)
    var yearReleased: Int = 0,

    @Column(nullable = false)
    var yearDistilled: Int = 0,

    @Column(nullable = false)
    var age: Int = 0,

    @Column(nullable = false)
    var abv: Double = 0.0,

    @Column(nullable = false)
    var region: String = "",

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var category: WhiskyCategory = WhiskyCategory.SCOTCH,

    @Column(nullable = false)
    var bottles: Int = 0,
) {
    val isLowStock: Boolean
        get() = bottles <= 2
}
