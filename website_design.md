<high_level_design>
## 1. Brand & Art Direction Overview
GamesFull is a sleek, modern gaming website with a dark theme that emphasizes visual impact through high-quality game artwork and imagery. The design follows a gaming-centric aesthetic with bold typography, vibrant accent colors, and immersive full-width hero sections. The layout prioritizes content discovery through organized game galleries, statistics, and collections, creating an engaging browsing experience for gamers.

## 2. Color Palette

| Token | HEX / RGB | Usage | Notes |
|-------|-----------|-------|-------|
| Primary Background | #0F1419 | Main background, body | Deep dark blue-gray |
| Secondary Background | #1A2332 | Cards, sections | Lighter dark blue |
| Accent Green | #00D084 | Buttons, highlights, brand | Vibrant emerald green |
| Text Primary | #FFFFFF | Headings, primary text | Pure white |
| Text Secondary | #B0BEC5 | Secondary text, descriptions | Light gray-blue |
| Text Muted | #6B7780 | Tertiary text, metadata | Muted gray |
| Card Background | #233447 | Game cards, content cards | Dark blue-gray |
| Success Green | #4CAF50 | Status indicators | Standard success green |
| Warning Orange | #FF9800 | Status badges | Orange for updates |
| Red Accent | #F44336 | Promotional banners | Netflix red |

## 3. Typography Scale

- **Primary Font**: System font stack (Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto)
- **Display**: 48px, font-weight: 700, line-height: 1.2
- **H1**: 36px, font-weight: 700, line-height: 1.3
- **H2**: 28px, font-weight: 600, line-height: 1.4  
- **H3**: 24px, font-weight: 600, line-height: 1.4
- **Body Large**: 18px, font-weight: 400, line-height: 1.6
- **Body**: 16px, font-weight: 400, line-height: 1.5
- **Small**: 14px, font-weight: 400, line-height: 1.4
- **Caption**: 12px, font-weight: 500, line-height: 1.3

## 4. Spacing & Layout Grid

- **Container Max Width**: 1200px
- **Grid Columns**: 12-column grid system
- **Gutter**: 24px
- **Base Unit**: 8px
- **Section Padding**: 80px top/bottom, 24px left/right
- **Card Spacing**: 16px gap between cards
- **Component Padding**: 16px, 24px, 32px variants
- **Hero Section**: Full viewport width with overlay

## 5. Visual Effects & Treatments

- **Border Radius**: 12px for cards, 8px for buttons, 4px for small elements
- **Box Shadow**: 
  - Cards: 0 4px 12px rgba(0, 0, 0, 0.3)
  - Hover: 0 8px 24px rgba(0, 0, 0, 0.4)
- **Transitions**: 0.3s ease-in-out for all interactive elements
- **Hover Effects**: Scale(1.05) transform, opacity changes
- **Gradients**: Linear overlays on hero images (rgba(0,0,0,0.6) to transparent)
- **Image Aspect Ratios**: 193x288px for game posters, 16:9 for hero images

## 6. Component Styles

**Navigation Bar**:
- Background: rgba(15, 20, 25, 0.95) with backdrop blur
- Height: 64px
- Logo: White text with green "Full" accent
- Links: White text, green hover state

**Game Cards**:
- Background: #233447
- Border radius: 12px
- Aspect ratio: 193:288 for posters
- Hover: Transform scale(1.05), shadow increase
- Status badges: Top-right corner with colored backgrounds

**Buttons**:
- Primary: #00D084 background, white text, 12px border radius
- Secondary: Transparent with green border
- Padding: 12px 24px
- Font weight: 600

**Hero Section**:
- Full width background images
- Dark gradient overlay
- White text with green accent buttons
- Left-aligned content with navigation arrows

**Statistics Section**:
- Dark background with green accent highlights
- Large numbers with descriptive labels
- Horizontal layout with equal spacing

## 7. Site Sections

1. **Advertisement Banner** - Netflix promotional banner at top
2. **Hero Carousel** - Featured games with full-width images and descriptions
3. **Account Creation CTA** - Prominent green banner encouraging registration
4. **Latest Games** - Horizontal scrolling game cards with status badges
5. **Most Downloaded** - Popular games with download statistics
6. **Most Visited** - Games with view count metrics  
7. **Collections** - Game franchise collections with view counts
8. **Statistics Section** - Site metrics and achievements
9. **Navigation Footer** - Links organized by categories
10. **Footer** - Copyright, legal links, and social media icons
</high_level_design>

<theme>
dark
</theme>

<sections>
<clone_section>
    <file_path>src/components/sections/advertisement-banner.tsx</file_path>
    <design_instructions>Clone the top promotional banner with -90% discount offer, Netflix logo, and red call-to-action styling on dark background with animated visual elements including geometric patterns and character imagery.</design_instructions>
    <assets>["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/netflix-1755311466909-1.jpg?"]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/hero-section.tsx</file_path>
    <design_instructions>Clone the hero section featuring "Hollow Knight Silksong" with large white headline text, game description paragraph, green "Ver juego" button, and dark atmospheric background image with subtle geometric overlays and navigation arrows.</design_instructions>
    <assets>["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hollow-knight-silksong-1757012805751-2.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/kingdom-come-deliverance-ii-gold-edition-1751773755989-3.jpg?"]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/signup-cta.tsx</file_path>
    <design_instructions>Clone the signup call-to-action section with rocket emojis, "Crea una cuenta en GamesFull" heading with green accent text, description about rating games, and prominent "CLICK AQUI" button on teal/green gradient background.</design_instructions>
    <assets>[]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/latest-games.tsx</file_path>
    <design_instructions>Clone the "Últimos juegos" section with horizontal scrollable game cards showing game covers, titles, and "nuevo/actualizado" badges in green and orange colors, with "Ver mas" link in top right corner.</design_instructions>
    <assets>["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/pacman-world-2-repac-1759011422374-193x288-4.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hades-ii-1758827848134-193x288-5.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/silent-hill-f-deluxe-edition-1758647244596-193x288-6.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/stellaris-galaxy-edition-1935-poster-193x288-7.jpg?"]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/most-downloaded.tsx</file_path>
    <design_instructions>Clone the "Más descargados" section with horizontal scrollable game cards displaying download counts (like 356.1k), game covers, and titles with navigation arrows and "Ver mas" link.</design_instructions>
    <assets>["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/grand-theft-auto-v-1006-poster-193x288-8.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/God-of-War-193x288-9.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Red-Dead-Redemption-2-193x288-10.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Days-Gone-193x288-11.jpg?"]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/most-visited.tsx</file_path>
    <design_instructions>Clone the "Más visitados" section with horizontal scrollable game cards showing view counts with eye icons (like 748.5k), game covers, titles and navigation arrows.</design_instructions>
    <assets>["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/God-of-War-193x288-9.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/grand-theft-auto-v-1006-poster-193x288-8.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Days-Gone-193x288-11.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Cyberpunk-2077-193x288-12.jpg?"]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/collections.tsx</file_path>
    <design_instructions>Clone the "Colecciones" section with horizontal scrollable collection cards showing game franchise images, titles like "Resident Evil", "Assassins Creed", "Batman", view counts, and green "Ver Colección" buttons overlaid on dark game artwork backgrounds.</design_instructions>
    <assets>["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/resident-evil-1747665389414-thumbnail-13.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/assassin-creed-1747615863366-thumbnail-14.jpg?", "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/batman-1747667518471-thumbnail-15.jpg?"]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/statistics.tsx</file_path>
    <design_instructions>Clone the statistics section with "Estadísticas de Gamesfull" heading featuring green accent text, horizontal layout showing game controller icon with stats for "Todos los juegos: 1330", "Total de descargas: 28.3M", "Todas las Colecciones: 14", and "Usuarios registrados: 693" with progress bars.</design_instructions>
    <assets>[]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/navigation-header.tsx</file_path>
    <design_instructions>Clone the navigation header with GamesFull logo and controller icon on left, navigation menu items "Inicio", "Juegos", "Colecciones", "Categorías" in center, and search icon plus user icon on right, all on dark background with green accent colors.</design_instructions>
    <assets>["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/svgs/logo-1.svg?"]</assets>
  </clone_section>

  <clone_section>
    <file_path>src/components/sections/footer.tsx</file_path>
    <design_instructions>Clone the footer section with GamesFull logo and controller icon, description text about the gaming website, three-column layout for "Legal", "Soporte", and "Más" sections with links, social media icons (Twitter, Discord, Telegram), and copyright text "Copyright © 2024–2025 | Gamesfull.app" on dark background.</design_instructions>
    <assets>[]</assets>
  </clone_section>
</sections>