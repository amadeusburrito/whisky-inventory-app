import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";

type Category = "Scotch" | "Bourbon" | "Rye" | "Japanese";

type Whisky = {
  id: string;
  bottleName: string;
  distillery: string;
  yearReleased: number;
  yearDistilled: number;
  age: number;
  abv: number;
  region: string;
  category: Category;
  bottles: number;
  accent: string;
};

const categories: Array<"All" | Category> = [
  "All",
  "Scotch",
  "Bourbon",
  "Rye",
  "Japanese",
];

const initialWhiskies: Whisky[] = [
  {
    id: "1",
    bottleName: "Highland Reserve",
    distillery: "North Glen Distillery",
    yearReleased: 2019,
    yearDistilled: 2007,
    age: 12,
    abv: 46,
    region: "Speyside, Scotland",
    category: "Scotch",
    bottles: 4,
    accent: "#B4864E",
  },
  {
    id: "2",
    bottleName: "Smoky Coast",
    distillery: "Harbor & Heather",
    yearReleased: 2021,
    yearDistilled: 2009,
    age: 12,
    abv: 48,
    region: "Islay, Scotland",
    category: "Scotch",
    bottles: 2,
    accent: "#738278",
  },
  {
    id: "3",
    bottleName: "Copper Still No. 8",
    distillery: "Red Clay Works",
    yearReleased: 2024,
    yearDistilled: 2022,
    age: 2,
    abv: 50,
    region: "Kentucky, USA",
    category: "Bourbon",
    bottles: 6,
    accent: "#A75D3E",
  },
  {
    id: "4",
    bottleName: "Maple Ridge Rye",
    distillery: "Old Mill Spirits",
    yearReleased: 2020,
    yearDistilled: 2015,
    age: 5,
    abv: 45,
    region: "Vermont, USA",
    category: "Rye",
    bottles: 1,
    accent: "#9B8055",
  },
  {
    id: "5",
    bottleName: "Quiet Garden",
    distillery: "Mizunara House",
    yearReleased: 2023,
    yearDistilled: 2015,
    age: 8,
    abv: 43,
    region: "Nagano, Japan",
    category: "Japanese",
    bottles: 3,
    accent: "#83917B",
  },
  {
    id: "6",
    bottleName: "Amber Orchard",
    distillery: "North Glen Distillery",
    yearReleased: 2025,
    yearDistilled: 2013,
    age: 12,
    abv: 46,
    region: "Highlands, Scotland",
    category: "Scotch",
    bottles: 2,
    accent: "#B77D49",
  },
];

const colors = {
  background: "#F6F5F1",
  surface: "#FFFFFF",
  ink: "#242A24",
  muted: "#878A80",
  line: "#E9E8E1",
  green: "#475D4D",
  paleGreen: "#E8EDE6",
  amber: "#B98542",
  paleAmber: "#F5EDDF",
};

export default function App() {
  const { width } = useWindowDimensions();
  const isWide = width >= 980;
  const [whiskies, setWhiskies] = useState(initialWhiskies);
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [bottleName, setBottleName] = useState("");
  const [distillery, setDistillery] = useState("");
  const [yearReleased, setYearReleased] = useState("");
  const [yearDistilled, setYearDistilled] = useState("");
  const [age, setAge] = useState("");
  const [abv, setAbv] = useState("");
  const [region, setRegion] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [newCategory, setNewCategory] = useState<Category>("Scotch");
  const [formError, setFormError] = useState("");

  const bottleCount = whiskies.reduce((total, item) => total + item.bottles, 0);
  const lowStockCount = whiskies.filter((item) => item.bottles <= 2).length;
  const visibleWhiskies = useMemo(() => {
    const query = search.trim().toLowerCase();
    return whiskies.filter((item) => {
      const matchesCategory = filter === "All" || item.category === filter;
      const matchesSearch =
        query.length === 0 ||
        `${item.bottleName} ${item.distillery} ${item.region} ${item.category} ${item.yearReleased} ${item.yearDistilled} ${item.age} ${item.abv}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [filter, search, whiskies]);

  function changeBottles(id: string, change: number) {
    setWhiskies((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, bottles: Math.max(0, item.bottles + change) }
          : item,
      ),
    );
  }

  function addWhisky() {
    const bottleQuantity = Number(quantity);
    const releasedYearValue = Number(yearReleased);
    const distilledYearValue = Number(yearDistilled);
    const ageValue = Number(age);
    const abvValue = Number(abv);

    if (
      !bottleName.trim() ||
      !distillery.trim() ||
      !yearReleased.trim() ||
      !yearDistilled.trim() ||
      !age.trim() ||
      !abv.trim() ||
      !region.trim()
    ) {
      setFormError("Complete all whisky details to continue.");
      return;
    }
    if (
      !Number.isInteger(releasedYearValue) ||
      !Number.isInteger(distilledYearValue) ||
      !Number.isInteger(ageValue) ||
      releasedYearValue < 1800 ||
      distilledYearValue < 1800 ||
      distilledYearValue > releasedYearValue ||
      ageValue < 0 ||
      !Number.isFinite(abvValue) ||
      abvValue <= 0 ||
      abvValue > 100
    ) {
      setFormError("Check the years, age, and ABV values.");
      return;
    }
    if (
      !quantity.trim() ||
      !Number.isInteger(bottleQuantity) ||
      bottleQuantity < 0
    ) {
      setFormError("Enter a whole number of bottles (zero or more).");
      return;
    }

    setWhiskies((current) => [
      {
        id: `${Date.now()}`,
        bottleName: bottleName.trim(),
        distillery: distillery.trim(),
        yearReleased: releasedYearValue,
        yearDistilled: distilledYearValue,
        age: ageValue,
        abv: abvValue,
        region: region.trim(),
        category: newCategory,
        bottles: bottleQuantity,
        accent: "#78856F",
      },
      ...current,
    ]);
    setBottleName("");
    setDistillery("");
    setYearReleased("");
    setYearDistilled("");
    setAge("");
    setAbv("");
    setRegion("");
    setQuantity("1");
    setNewCategory("Scotch");
    setFormError("");
    setFilter("All");
    setSearch("");
    setIsAddOpen(false);
  }

  function closeAddForm() {
    setIsAddOpen(false);
    setFormError("");
  }

  return (
    <View style={styles.app}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      {isWide && <SideRail onAdd={() => setIsAddOpen(true)} />}
      <View style={styles.main}>
        <ScrollView
          contentContainerStyle={[
            styles.page,
            isWide && styles.pageWide,
            !isWide && styles.pageMobile,
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.topbar}>
            {!isWide && (
              <View style={styles.mobileBrand}>
                <BrandMark />
                <Text style={styles.brandName}>stillroom</Text>
              </View>
            )}
            {isWide && <Text style={styles.breadcrumb}>YOUR COLLECTION</Text>}
            <View style={styles.topbarRight}>
              <Text style={styles.todayLabel}>YOUR PRIVATE CELLAR</Text>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>S</Text>
              </View>
            </View>
          </View>

          <View style={styles.intro}>
            <View style={styles.introCopy}>
              <Text style={styles.eyebrow}>THE COLLECTION</Text>
              <Text style={styles.title}>A good one,{"\n"}kept close.</Text>
              <Text style={styles.subtitle}>
                A considered record of what you have, and what you love.
              </Text>
            </View>
            {isWide && (
              <View style={styles.introStamp}>
                <Text style={styles.stampTop}>EST.</Text>
                <Text style={styles.stampYear}>2026</Text>
                <View style={styles.stampRule} />
                <Text style={styles.stampBottom}>SINGLE MALT{"\n"}& GOOD COMPANY</Text>
              </View>
            )}
          </View>

          <View style={styles.stats}>
            <StatCard label="BOTTLES ON HAND" value={`${bottleCount}`} detail="Across your collection" />
            <StatCard label="EXPRESSIONS" value={`${whiskies.length}`} detail="Distinct bottles" />
            <StatCard
              label="RUNNING LOW"
              value={`${lowStockCount}`}
              detail="Two bottles or fewer"
              highlight
            />
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>On the shelf</Text>
              <Text style={styles.sectionSubtitle}>
                {visibleWhiskies.length} {visibleWhiskies.length === 1 ? "expression" : "expressions"} in view
              </Text>
            </View>
            <Pressable
              onPress={() => setIsAddOpen(true)}
              style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Add a whisky"
            >
              <Text style={styles.addButtonPlus}>+</Text>
              <Text style={styles.addButtonText}>Add a bottle</Text>
            </Pressable>
          </View>

          <View style={[styles.toolbar, isWide && styles.toolbarWide]}>
            <View style={[styles.searchBox, isWide && styles.searchBoxWide]}>
              <Text style={styles.searchMark}>⌕</Text>
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search your collection"
                placeholderTextColor="#A0A198"
                style={styles.searchInput}
                accessibilityLabel="Search whisky collection"
                returnKeyType="search"
              />
              {search.length > 0 && (
                <Pressable onPress={() => setSearch("")} accessibilityLabel="Clear search">
                  <Text style={styles.clearSearch}>×</Text>
                </Pressable>
              )}
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[
                styles.filters,
                isWide && styles.filtersWide,
              ]}
            >
              {categories.map((category) => {
                const selected = filter === category;
                return (
                  <Pressable
                    key={category}
                    onPress={() => setFilter(category)}
                    style={[styles.filterChip, selected && styles.filterChipSelected]}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        selected && styles.filterTextSelected,
                      ]}
                    >
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {visibleWhiskies.length > 0 ? (
            <View style={[styles.collectionGrid, isWide && styles.collectionGridWide]}>
              {visibleWhiskies.map((item) => (
                <WhiskyCard
                  key={item.id}
                  item={item}
                  wide={isWide}
                  onChangeBottles={changeBottles}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Nothing on this shelf yet.</Text>
              <Text style={styles.emptyCopy}>
                Try another search, or add an expression to your collection.
              </Text>
              <Pressable onPress={() => setIsAddOpen(true)} style={styles.emptyAction}>
                <Text style={styles.emptyActionText}>Add your first bottle</Text>
              </Pressable>
            </View>
          )}

          <Text style={styles.footerNote}>
            A little patience makes for a better pour.
          </Text>
        </ScrollView>
        {!isWide && <MobileNav onAdd={() => setIsAddOpen(true)} />}
      </View>

      <Modal
        visible={isAddOpen}
        animationType="fade"
        transparent
        onRequestClose={closeAddForm}
      >
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={closeAddForm} />
          <ScrollView
            style={styles.modalCard}
            contentContainerStyle={styles.modalContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.modalHeading}>
              <View>
                <Text style={styles.eyebrow}>MAKE ROOM ON THE SHELF</Text>
                <Text style={styles.modalTitle}>Add an expression</Text>
              </View>
              <Pressable onPress={closeAddForm} accessibilityLabel="Close form">
                <Text style={styles.modalClose}>×</Text>
              </Pressable>
            </View>
            <FormField
              label="DISTILLERY"
              value={distillery}
              onChangeText={setDistillery}
              placeholder="e.g. North Glen Distillery"
            />
            <FormField
              label="BOTTLE NAME"
              value={bottleName}
              onChangeText={setBottleName}
              placeholder="e.g. Highland Reserve"
            />
            <FormField
              label="YEAR RELEASED"
              value={yearReleased}
              onChangeText={setYearReleased}
              placeholder="e.g. 2019"
              keyboardType="number-pad"
            />
            <FormField
              label="YEAR DISTILLED"
              value={yearDistilled}
              onChangeText={setYearDistilled}
              placeholder="e.g. 2007"
              keyboardType="number-pad"
            />
            <FormField
              label="AGE (YEARS)"
              value={age}
              onChangeText={setAge}
              placeholder="e.g. 12"
              keyboardType="number-pad"
            />
            <FormField
              label="ABV (%)"
              value={abv}
              onChangeText={setAbv}
              placeholder="e.g. 46.0"
              keyboardType="decimal-pad"
            />
            <FormField label="REGION" value={region} onChangeText={setRegion} placeholder="e.g. Speyside, Scotland" />
            <Text style={styles.fieldLabel}>STYLE</Text>
            <View style={styles.formCategories}>
              {categories.slice(1).map((category) => (
                <Pressable
                  key={category}
                  onPress={() => setNewCategory(category)}
                  style={[
                    styles.formCategory,
                    newCategory === category && styles.formCategorySelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.formCategoryText,
                      newCategory === category && styles.formCategoryTextSelected,
                    ]}
                  >
                    {category}
                  </Text>
                </Pressable>
              ))}
            </View>
            <FormField
              label="BOTTLES ON HAND"
              value={quantity}
              onChangeText={setQuantity}
              placeholder="1"
              keyboardType="number-pad"
            />
            {formError ? <Text style={styles.formError}>{formError}</Text> : null}
            <Pressable
              onPress={addWhisky}
              style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Text style={styles.saveButtonText}>Add to collection</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

function BrandMark() {
  return (
    <View style={styles.brandMark}>
      <View style={styles.brandMarkInner}>
        <Text style={styles.brandMarkText}>S</Text>
      </View>
    </View>
  );
}

function SideRail({ onAdd }: { onAdd: () => void }) {
  return (
    <View style={styles.rail}>
      <View style={styles.railBrand}>
        <BrandMark />
        <Text style={styles.brandName}>stillroom</Text>
      </View>
      <Text style={styles.railSectionLabel}>YOUR SPACE</Text>
      <View style={styles.railActive}>
        <View style={styles.railActiveDot} />
        <Text style={styles.railActiveText}>My collection</Text>
      </View>
      <Text style={styles.railSectionLabel}>KEEP EXPLORING</Text>
      <Text style={styles.railLink}>Tasting notes</Text>
      <Text style={styles.railLink}>Wishlist</Text>
      <View style={styles.railBottom}>
        <View style={styles.railQuote}>
          <Text style={styles.railQuoteMark}>“</Text>
          <Text style={styles.railQuoteText}>
            Too much of anything is bad, but too much good whiskey is barely enough.
          </Text>
          <Text style={styles.railQuoteBy}>— MARK TWAIN</Text>
        </View>
        <Pressable onPress={onAdd} style={styles.railAdd}>
          <Text style={styles.railAddText}>+  Add a bottle</Text>
        </Pressable>
        <Text style={styles.railVersion}>STILLROOM  ·  YOUR PRIVATE CELLAR</Text>
      </View>
    </View>
  );
}

function StatCard({
  label,
  value,
  detail,
  highlight = false,
}: {
  label: string;
  value: string;
  detail: string;
  highlight?: boolean;
}) {
  return (
    <View style={[styles.statCard, highlight && styles.statCardHighlight]}>
      <Text style={[styles.statLabel, highlight && styles.statLabelHighlight]}>{label}</Text>
      <Text style={[styles.statValue, highlight && styles.statValueHighlight]}>{value}</Text>
      <Text style={[styles.statDetail, highlight && styles.statDetailHighlight]}>{detail}</Text>
    </View>
  );
}

function WhiskyCard({
  item,
  wide,
  onChangeBottles,
}: {
  item: Whisky;
  wide: boolean;
  onChangeBottles: (id: string, change: number) => void;
}) {
  const lowStock = item.bottles <= 2;
  return (
    <View style={[styles.whiskyCard, wide && styles.whiskyCardWide]}>
      <View style={[styles.bottleArt, { backgroundColor: item.accent }]}>
        <View style={styles.bottleCap} />
        <View style={styles.bottleNeck} />
        <View style={styles.bottleBody}>
          <View style={styles.bottleLabel}>
            <Text style={styles.bottleLabelSmall}>STILLROOM</Text>
            <View style={styles.bottleLabelRule} />
            <Text numberOfLines={2} style={styles.bottleLabelName}>{item.bottleName}</Text>
            <Text style={styles.bottleLabelRegion}>{item.region.split(",")[0].toUpperCase()}</Text>
          </View>
        </View>
        <View style={styles.artShine} />
      </View>
      <View style={styles.whiskyInfo}>
        <View style={styles.whiskyTopline}>
          <Text style={styles.whiskyCategory}>{item.category.toUpperCase()}</Text>
          {lowStock ? (
            <View style={styles.lowStockBadge}>
              <View style={styles.lowStockDot} />
              <Text style={styles.lowStockText}>
                {item.bottles === 0 ? "OUT OF STOCK" : "LOW STOCK"}
              </Text>
            </View>
          ) : (
            <Text style={styles.stockStatus}>IN THE CELLAR</Text>
          )}
        </View>
        <Text numberOfLines={1} style={styles.whiskyName}>{item.bottleName}</Text>
        <Text numberOfLines={1} style={styles.whiskyOrigin}>
          {item.distillery}  ·  {item.region}
        </Text>
        <Text numberOfLines={1} style={styles.whiskyDetail}>
          Age {item.age} years  ·  {item.abv}% ABV
        </Text>
        <Text numberOfLines={1} style={styles.whiskyDetail}>
          Distilled {item.yearDistilled}  ·  Released {item.yearReleased}
        </Text>
        <View style={styles.cardDivider} />
        <View style={styles.cardBottom}>
          <Text style={styles.bottleCount}>
            {item.bottles} {item.bottles === 1 ? "bottle" : "bottles"}
          </Text>
          <View style={styles.quantityControls}>
            <Pressable
              onPress={() => onChangeBottles(item.id, -1)}
              disabled={item.bottles === 0}
              style={({ pressed }) => [
                styles.quantityButton,
                item.bottles === 0 && styles.quantityButtonDisabled,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${item.bottleName}`}
            >
              <Text style={styles.quantitySymbol}>−</Text>
            </Pressable>
            <Pressable
              onPress={() => onChangeBottles(item.id, 1)}
              style={({ pressed }) => [styles.quantityButton, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel={`Add one ${item.bottleName}`}
            >
              <Text style={styles.quantitySymbol}>+</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

function FormField({
  label,
  keyboardType = "default",
  ...inputProps
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: "default" | "number-pad" | "decimal-pad";
}) {
  return (
    <View style={styles.formField}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        {...inputProps}
        keyboardType={keyboardType}
        style={styles.formInput}
        placeholderTextColor="#A0A198"
        autoCapitalize="words"
      />
    </View>
  );
}

function MobileNav({ onAdd }: { onAdd: () => void }) {
  return (
    <View style={styles.mobileNav}>
      <View style={styles.mobileNavItem}>
        <View style={styles.mobileNavIndicator} />
        <Text style={styles.mobileNavActive}>COLLECTION</Text>
      </View>
      <Pressable onPress={onAdd} style={styles.mobileNavAdd} accessibilityLabel="Add a bottle">
        <Text style={styles.mobileNavPlus}>+</Text>
      </Pressable>
      <View style={styles.mobileNavItem}>
        <Text style={styles.mobileNavInactive}>SAVED</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: colors.background,
    minHeight: "100%",
  },
  main: {
    flex: 1,
    minWidth: 0,
  },
  rail: {
    width: 248,
    backgroundColor: "#F0EFE9",
    borderRightWidth: 1,
    borderRightColor: colors.line,
    paddingHorizontal: 27,
    paddingTop: 36,
    paddingBottom: 26,
  },
  railBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 62,
  },
  brandMark: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderColor: colors.green,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  brandMarkInner: {
    width: 26,
    height: 26,
    borderWidth: 1,
    borderColor: colors.green,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  brandMarkText: {
    color: colors.green,
    fontSize: 13,
    fontFamily: "serif",
    fontWeight: "600",
  },
  brandName: {
    fontSize: 19,
    color: colors.ink,
    letterSpacing: 0.2,
    fontFamily: "serif",
  },
  railSectionLabel: {
    color: "#9A9B91",
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: "700",
    marginBottom: 15,
    marginTop: 8,
  },
  railActive: {
    height: 42,
    borderRadius: 6,
    paddingHorizontal: 12,
    backgroundColor: "#E5E9E1",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 31,
  },
  railActiveDot: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.green,
  },
  railActiveText: {
    color: colors.green,
    fontSize: 12,
    fontWeight: "600",
  },
  railLink: {
    color: "#73766E",
    fontSize: 12,
    paddingVertical: 11,
    paddingLeft: 12,
  },
  railBottom: {
    marginTop: "auto",
  },
  railQuote: {
    borderTopWidth: 1,
    borderTopColor: "#DEDDD4",
    paddingTop: 22,
    marginBottom: 24,
  },
  railQuoteMark: {
    color: colors.amber,
    fontSize: 33,
    lineHeight: 34,
    fontFamily: "serif",
  },
  railQuoteText: {
    color: "#73766E",
    fontSize: 12,
    lineHeight: 19,
    fontFamily: "serif",
    fontStyle: "italic",
  },
  railQuoteBy: {
    color: "#9A9B91",
    fontSize: 8,
    letterSpacing: 1.2,
    marginTop: 12,
    fontWeight: "700",
  },
  railAdd: {
    height: 43,
    borderWidth: 1,
    borderColor: "#D4D6CE",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },
  railAddText: {
    color: colors.green,
    fontSize: 12,
    fontWeight: "600",
  },
  railVersion: {
    color: "#A1A297",
    fontSize: 7,
    letterSpacing: 0.8,
  },
  page: {
    paddingHorizontal: 58,
    paddingBottom: 48,
    width: "100%",
    maxWidth: 1380,
    alignSelf: "center",
  },
  pageWide: {
    paddingTop: 32,
  },
  pageMobile: {
    paddingTop: 18,
    paddingHorizontal: 21,
    paddingBottom: 38,
  },
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 38,
    marginBottom: 26,
  },
  breadcrumb: {
    color: "#96988F",
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: "700",
  },
  mobileBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  topbarRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  todayLabel: {
    color: "#96988F",
    fontSize: 8,
    letterSpacing: 1.1,
    fontWeight: "700",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E5E7E0",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: colors.green,
    fontSize: 12,
    fontFamily: "serif",
  },
  intro: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 173,
    marginBottom: 25,
  },
  introCopy: {
    flex: 1,
  },
  eyebrow: {
    color: colors.amber,
    fontSize: 9,
    letterSpacing: 1.8,
    fontWeight: "700",
    marginBottom: 11,
  },
  title: {
    color: colors.ink,
    fontSize: 43,
    lineHeight: 47,
    letterSpacing: -1,
    fontFamily: "serif",
  },
  subtitle: {
    color: "#777B72",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
    maxWidth: 390,
  },
  introStamp: {
    height: 112,
    width: 112,
    borderWidth: 1,
    borderColor: "#D8D5C9",
    borderRadius: 56,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 36,
    transform: [{ rotate: "-9deg" }],
  },
  stampTop: {
    color: "#949489",
    fontSize: 7,
    letterSpacing: 2,
  },
  stampYear: {
    color: colors.green,
    fontSize: 22,
    fontFamily: "serif",
    marginVertical: 1,
  },
  stampRule: {
    width: 42,
    height: 1,
    backgroundColor: "#C9C6B9",
    marginBottom: 5,
  },
  stampBottom: {
    color: "#949489",
    fontSize: 6,
    lineHeight: 9,
    letterSpacing: 1,
    textAlign: "center",
  },
  stats: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 42,
  },
  statCard: {
    flex: 1,
    minHeight: 103,
    backgroundColor: colors.surface,
    borderRadius: 6,
    paddingHorizontal: 17,
    paddingTop: 15,
    paddingBottom: 13,
    borderWidth: 1,
    borderColor: "#EEEEE9",
  },
  statCardHighlight: {
    backgroundColor: "#EFF1EA",
    borderColor: "#E6E9E0",
  },
  statLabel: {
    color: "#92948A",
    fontSize: 8,
    letterSpacing: 1.15,
    fontWeight: "700",
  },
  statLabelHighlight: {
    color: colors.green,
  },
  statValue: {
    color: colors.ink,
    fontSize: 28,
    lineHeight: 34,
    fontFamily: "serif",
    marginTop: 6,
  },
  statValueHighlight: {
    color: colors.green,
  },
  statDetail: {
    color: "#999A91",
    fontSize: 9,
    marginTop: 1,
  },
  statDetailHighlight: {
    color: "#73806F",
  },
  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    color: colors.ink,
    fontFamily: "serif",
    fontSize: 25,
  },
  sectionSubtitle: {
    color: "#96988F",
    fontSize: 10,
    marginTop: 4,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 40,
    backgroundColor: colors.green,
    borderRadius: 5,
    paddingHorizontal: 15,
  },
  addButtonPlus: {
    color: "#F4F4EF",
    fontSize: 18,
    lineHeight: 20,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  toolbar: {
    marginBottom: 16,
  },
  toolbarWide: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    height: 40,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: "#E6E5DE",
    borderRadius: 5,
    backgroundColor: "#FBFAF7",
    marginBottom: 12,
  },
  searchBoxWide: {
    width: 290,
  },
  searchMark: {
    color: "#8C8F85",
    fontSize: 21,
    lineHeight: 24,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: colors.ink,
    fontSize: 11,
    paddingVertical: 7,
  },
  clearSearch: {
    color: "#777B72",
    fontSize: 20,
    paddingHorizontal: 4,
  },
  filters: {
    gap: 7,
    paddingBottom: 1,
  },
  filtersWide: {
    flex: 1,
    justifyContent: "flex-end",
  },
  filterChip: {
    height: 31,
    paddingHorizontal: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E4E3DC",
    alignItems: "center",
    justifyContent: "center",
  },
  filterChipSelected: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  filterText: {
    color: "#777A70",
    fontSize: 10,
  },
  filterTextSelected: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  collectionGrid: {
    gap: 12,
  },
  collectionGridWide: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  whiskyCard: {
    flexDirection: "row",
    minHeight: 159,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: "#ECEBE5",
    borderRadius: 6,
    overflow: "hidden",
  },
  whiskyCardWide: {
    width: "48.8%",
    marginRight: "1.2%",
    marginBottom: 12,
  },
  bottleArt: {
    width: 108,
    alignItems: "center",
    justifyContent: "flex-end",
    overflow: "hidden",
    paddingBottom: 13,
  },
  bottleCap: {
    width: 18,
    height: 12,
    backgroundColor: "#D6C6A7",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    marginBottom: -1,
    zIndex: 2,
  },
  bottleNeck: {
    width: 24,
    height: 20,
    backgroundColor: "#D5C49E",
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    zIndex: 1,
  },
  bottleBody: {
    width: 68,
    height: 99,
    marginTop: -2,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: "#D7C6A4",
    padding: 6,
    justifyContent: "center",
    zIndex: 1,
  },
  bottleLabel: {
    height: 60,
    backgroundColor: "#F1EBDD",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  bottleLabelSmall: {
    color: "#9C8055",
    fontSize: 5,
    letterSpacing: 1,
    fontWeight: "700",
  },
  bottleLabelRule: {
    height: 1,
    width: 24,
    backgroundColor: "#CFC2A8",
    marginTop: 3,
    marginBottom: 3,
  },
  bottleLabelName: {
    color: "#514B3F",
    fontFamily: "serif",
    fontSize: 8,
    textAlign: "center",
  },
  bottleLabelRegion: {
    color: "#9B8B70",
    fontSize: 4,
    letterSpacing: 0.6,
    marginTop: 3,
  },
  artShine: {
    position: "absolute",
    width: 12,
    height: 87,
    backgroundColor: "rgba(255,255,255,0.12)",
    left: 20,
    top: 39,
    borderRadius: 10,
    transform: [{ rotate: "4deg" }],
  },
  whiskyInfo: {
    flex: 1,
    minWidth: 0,
    justifyContent: "center",
    paddingHorizontal: 15,
    paddingVertical: 13,
  },
  whiskyTopline: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 7,
  },
  whiskyCategory: {
    color: "#A28356",
    fontSize: 8,
    letterSpacing: 1.15,
    fontWeight: "700",
  },
  lowStockBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.paleAmber,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 10,
  },
  lowStockDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.amber,
  },
  lowStockText: {
    color: "#9A713A",
    fontSize: 7,
    letterSpacing: 0.5,
    fontWeight: "700",
  },
  stockStatus: {
    color: "#9A9D94",
    fontSize: 7,
    letterSpacing: 0.6,
  },
  whiskyName: {
    color: colors.ink,
    fontFamily: "serif",
    fontSize: 19,
    lineHeight: 23,
  },
  whiskyOrigin: {
    color: "#85887F",
    fontSize: 9,
    marginTop: 4,
  },
  whiskyDetail: {
    color: "#777A70",
    fontSize: 9,
    marginTop: 3,
  },
  cardDivider: {
    height: 1,
    backgroundColor: "#F0EFEA",
    marginTop: 8,
    marginBottom: 8,
  },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bottleCount: {
    color: "#777A70",
    fontSize: 10,
  },
  quantityControls: {
    flexDirection: "row",
    gap: 6,
  },
  quantityButton: {
    height: 25,
    width: 25,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E3E4DC",
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButtonDisabled: {
    opacity: 0.4,
  },
  quantitySymbol: {
    color: colors.green,
    fontSize: 15,
    lineHeight: 18,
  },
  emptyState: {
    minHeight: 220,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FBFAF7",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 24,
    marginTop: 3,
  },
  emptyTitle: {
    color: colors.ink,
    fontFamily: "serif",
    fontSize: 22,
  },
  emptyCopy: {
    color: "#85887F",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 8,
    maxWidth: 280,
  },
  emptyAction: {
    marginTop: 16,
    paddingVertical: 9,
    paddingHorizontal: 14,
    backgroundColor: colors.green,
    borderRadius: 4,
  },
  emptyActionText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  footerNote: {
    color: "#A0A196",
    fontSize: 9,
    textAlign: "center",
    fontFamily: "serif",
    fontStyle: "italic",
    marginTop: 30,
  },
  mobileNav: {
    minHeight: 62,
    backgroundColor: "#FBFAF7",
    borderTopWidth: 1,
    borderTopColor: "#E7E6DF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: Platform.OS === "android" ? 4 : 0,
  },
  mobileNavItem: {
    width: 100,
    alignItems: "center",
    justifyContent: "center",
    height: 42,
  },
  mobileNavIndicator: {
    height: 4,
    width: 4,
    borderRadius: 2,
    backgroundColor: colors.green,
    marginBottom: 6,
  },
  mobileNavActive: {
    color: colors.green,
    fontSize: 8,
    letterSpacing: 1,
    fontWeight: "700",
  },
  mobileNavInactive: {
    color: "#A0A196",
    fontSize: 8,
    letterSpacing: 1,
    fontWeight: "600",
  },
  mobileNavAdd: {
    height: 37,
    width: 37,
    borderRadius: 19,
    backgroundColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
  },
  mobileNavPlus: {
    color: "#FFFFFF",
    fontSize: 24,
    lineHeight: 28,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(24, 28, 24, 0.48)",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },
  modalCard: {
    width: "100%",
    maxWidth: 460,
    maxHeight: "94%",
    backgroundColor: "#FBFAF7",
    borderRadius: 8,
    elevation: 8,
  },
  modalContent: {
    padding: 25,
  },
  modalHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  modalTitle: {
    color: colors.ink,
    fontFamily: "serif",
    fontSize: 25,
    marginTop: 2,
  },
  modalClose: {
    color: "#85887F",
    fontSize: 26,
    lineHeight: 28,
    paddingHorizontal: 4,
  },
  formField: {
    marginBottom: 12,
  },
  fieldLabel: {
    color: "#777A70",
    fontSize: 8,
    letterSpacing: 1,
    fontWeight: "700",
    marginBottom: 6,
  },
  formInput: {
    height: 41,
    borderWidth: 1,
    borderColor: "#E4E3DC",
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
    color: colors.ink,
    fontSize: 11,
    paddingHorizontal: 11,
  },
  formCategories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 14,
  },
  formCategory: {
    borderWidth: 1,
    borderColor: "#E1E0D9",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  formCategorySelected: {
    backgroundColor: colors.paleGreen,
    borderColor: "#CAD2C7",
  },
  formCategoryText: {
    color: "#777A70",
    fontSize: 9,
  },
  formCategoryTextSelected: {
    color: colors.green,
    fontWeight: "700",
  },
  formError: {
    color: "#A34E3F",
    fontSize: 10,
    marginBottom: 10,
  },
  saveButton: {
    height: 43,
    backgroundColor: colors.green,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.78,
  },
});
