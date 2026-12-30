package com.stillroom.inventory;

public final class Whisky {
    private final String bottleName;
    private final String distillery;
    private final int yearReleased;
    private final int yearDistilled;
    private final int age;
    private final double abv;
    private final String region;
    private final String category;
    private final int accentColor;
    private int bottles;

    public Whisky(
            String bottleName,
            String distillery,
            int yearReleased,
            int yearDistilled,
            int age,
            double abv,
            String region,
            String category,
            int bottles,
            int accentColor
    ) {
        this.bottleName = bottleName;
        this.distillery = distillery;
        this.yearReleased = yearReleased;
        this.yearDistilled = yearDistilled;
        this.age = age;
        this.abv = abv;
        this.region = region;
        this.category = category;
        this.bottles = Math.max(0, bottles);
        this.accentColor = accentColor;
    }

    public String getBottleName() {
        return bottleName;
    }

    public String getDistillery() {
        return distillery;
    }

    public int getYearReleased() {
        return yearReleased;
    }

    public int getYearDistilled() {
        return yearDistilled;
    }

    public int getAge() {
        return age;
    }

    public double getAbv() {
        return abv;
    }

    public String getRegion() {
        return region;
    }

    public String getCategory() {
        return category;
    }

    public int getBottles() {
        return bottles;
    }

    public int getAccentColor() {
        return accentColor;
    }

    public boolean isLowStock() {
        return bottles <= 2;
    }

    public void changeBottles(int change) {
        long updated = (long) bottles + change;
        bottles = (int) Math.max(0L, Math.min(Integer.MAX_VALUE, updated));
    }
}
