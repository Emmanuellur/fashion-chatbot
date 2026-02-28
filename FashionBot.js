function getFashionResponse(userInput) {
    const input = userInput.toLowerCase().trim();

    // --- Helper Functions ---
    function random(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function containsAll(words) {
        return words.every(word => input.includes(word));
    }

    function containsAny(words) {
        return words.some(word => input.includes(word));
    }

    // ==================================================
    // 1. PSYCHOLOGY & IMPRESSION (Confidence, Respect)
    // ==================================================
    if (containsAny(["confidence", "insecurity", "insecure", "confident"])) {
        return random([
            "Confidence is 70% fit and 30% posture. If the clothes fit your shoulders and waist perfectly, you look confident. If you have to keep adjusting them, it signals insecurity.",
            "Bright colors and structured shoulders usually project confidence. Slouchy, ill-fitting fabrics can signal comfort but sometimes lack authority."
        ]);
    }

    if (containsAny(["authentic", "personality", "me"])) {
        return random([
            "Authenticity in fashion comes from comfort. If you feel like you're wearing a costume, it's not you. Does this outfit make you feel powerful or hidden?",
            "To match your personality, look at your daily habits. If you move fast, wear functional layers. If you like attention, use bold prints."
        ]);
    }

    if (containsAny(["respect", "command", "authority"])) {
        return random([
            "To command respect, prioritize structure (collars, blazers, stiff fabrics) and darker, neutral tones like navy, charcoal, or black.",
            "Respect is earned through details: ironed shirts, polished shoes, and a watch that fits your wrist."
        ]);
    }

    if (containsAny(["stand out", "notice", "attention"])) {
        return random([
            "To stand out correctly, change one major element: wear a bold color in a sea of neutrals, or wear a hat when no one else is.",
            "Don't try to be loud everywhere. If the shoes are loud, keep the shirt quiet. That’s how you stand out with class."
        ]);
    }

    // ==================================================
    // 2. LONGEVITY & TIMELESSNESS
    // ==================================================
    if (containsAny(["5 years", "five years", "future", "timeless"])) {
        return random([
            "Ask yourself: Is this item trendy (neon, heavy logos) or classic (leather, denim, wool)? Classic items last 5+ years; trends last 5 months.",
            "If it has a giant logo on it, you likely won't wear it in 5 years. If it's a clean cut with quality fabric, you will."
        ]);
    }

    if (containsAny(["capsule", "wardrobe"])) {
        return random([
            "A capsule wardrobe needs: a white tee, good denim, a black blazer, white sneakers, a tailored coat, and black dress shoes.",
            "Start with 3 colors: Navy, White, and Grey. Buy only items that match all three."
        ]);
    }

    // ==================================================
    // 3. STYLE ANALYSIS (Streetwear, Brands, Trends)
    // ==================================================
    if (containsAny(["streetwear", "classic", "style type"])) {
        return random([
            "Streetwear relies on oversized silhouettes, sneakers, and hoodies. Classic style relies on fit, collars, and leather shoes.",
            "If it has a hood or graphic print, it's streetwear. If it has a collar and tucks in, it's likely classic."
        ]);
    }

    if (containsAny(["trend", "latest", "fashion"])) {
        return random([
            "Current trends focus on 'quiet luxury' (no logos, expensive fabrics) and retro athletic wear.",
            "Wide-leg pants and vintage aesthetics are very strong right now. Skinny jeans are currently out of cycle."
        ]);
    }

    if (containsAny(["celebrity", "famous", "like a star"])) {
        return random([
            "Celebrities often use a 'third piece' rule. Pants + Shirt + Jacket/Accessory. The third piece makes the outfit.",
            "Look at celebrities like ASAP Rocky for bold pairings, or Ryan Reynolds for safe, classic layering."
        ]);
    }

    // ==================================================
    // 4. BUDGET & SHOPPING
    // ==================================================
    if (containsAny(["budget", "cheap", "affordable", "save money"])) {
        return random([
            "To dress well on a budget, focus on fit. A $20 shirt tailored for $10 looks better than a $200 shirt that doesn't fit.",
            "Stick to solid colors. Cheap fabrics look obvious in prints, but in black or white, they look expensive."
        ]);
    }

    if (containsAny(["recreate", "copy look", "similar"])) {
        return random([
            "Identify the silhouette (loose vs tight) and the color palette. You can find the same shape at Uniqlo, H&M, or thrift stores.",
            "Don't buy the brand, buy the fit. Look for 'boxy fit tee' or 'slim tapered trousers' in search bars."
        ]);
    }

    if (containsAny(["gift", "present", "buy for"])) {
        return random([
            "Accessories are the safest gifts. A scarf, a minimalist watch, or a simple gold chain fits everyone.",
            "Avoid buying pants or fitted shirts as gifts—sizing is too hard. Stick to bags, hoodies, or jewelry."
        ]);
    }

    // ==================================================
    // 5. SPECIFIC OCCASIONS (Interview, Date, Beach)
    // ==================================================
    if (containsAny(["interview", "job"])) {
        return random([
            "For interviews, it's better to be slightly overdressed than underdressed. A blazer is a power move. Blue implies trust.",
            "Keep it distracting-free. No loud jewelry, no strong cologne. Let your skills speak."
        ]);
    }

    if (containsAny(["date", "first date", "romantic"])) {
        return random([
            "For a first date, wear something you've already worn and feel good in. Nervousness + new uncomfortable clothes = disaster.",
            "A nice shirt with rolled sleeves and clean shoes is the golden standard for date nights."
        ]);
    }

    if (containsAny(["beach", "vacation", "summer"])) {
        return random([
            "Linen is your best friend for the beach. It wrinkles, but that's the vibe. Light colors reflect the sun.",
            "Don't wear leather shoes to the beach. Loafers, slides, or espadrilles are the way to go."
        ]);
    }

    // ==================================================
    // 6. STYLING & IMPROVEMENT
    // ==================================================
    if (containsAny(["improve", "better", "upgrade", "fastest way"])) {
        return random([
            "The fastest way to improve? Tuck in your shirt and wear a belt. It instantly fixes proportions.",
            "Match your shoes to your belt, and your socks to your pants. You'll look put together immediately."
        ]);
    }

    if (containsAny(["oversized", "baggy"])) {
        return random([
            "Rule of balance: Big top, small bottom. Or small top, big bottom. Big on big only works if you have height.",
            "If wearing an oversized tee, make sure the neck opening isn't stretched out."
        ]);
    }

    if (containsAny(["shoes", "footwear", "sneakers"])) {
        return random([
            "White sneakers go with everything casual. Black leather boots go with everything edgy. Loafers go with everything classy.",
            "Your shoes dictate the formality. You can wear a suit with sneakers to look casual, or jeans with loafers to look dressy."
        ]);
    }

    if (containsAny(["hair", "grooming"])) {
        return random([
            "Your haircut should balance your face shape. If you have a round face, you need volume on top. If you have a long face, keep the sides fuller.",
            "A messy outfit with neat hair looks intentional. A neat outfit with messy hair looks lazy."
        ]);
    }

    // ==================================================
    // 7. CONCEPTS (Sustainability, Body Type)
    // ==================================================
    if (containsAny(["sustainable", "fast fashion", "environment"])) {
        return random([
            "Fast fashion is cheap and trendy (Shein, Zara). Sustainable fashion is durable and ethical (Thrifting, Patagonia).",
            "The most sustainable shirt is the one you already own. Wear your clothes longer."
        ]);
    }

    if (containsAny(["body type", "fat", "skinny", "muscular"])) {
        return random([
            "If you are stocky, avoid horizontal stripes and focus on vertical layers. If you are skinny, layering adds necessary bulk.",
            "Fit the widest part of your body first (shoulders or hips) and tailor the rest."
        ]);
    }

    // ==================================================
    // 8. SPECIFIC COLOR COMBOS (Legacy Code Preserved)
    // ==================================================
    
    // Gold/Silver + Pink
    if (containsAny(["gold", "silver"]) && containsAny(["pink"]) && containsAny(["dress", "outfit"])) {
        if (containsAll(["gold", "pink"])) return "Gold warms up pink—great for evening.";
        if (containsAll(["silver", "pink"])) return "Silver cools down pink—fresh and modern.";
    }
    // ==================================================
    // 🎨 THE ULTIMATE COLOR MATCHING ENGINE
    // ==================================================

    // --- BLACK ---
    if (containsAny(["black"])) {
        if (containsAny(["brown"])) {
            return "Fashion rules used to forbid black and brown, but forget that. Dark chocolate brown and black is a high-fashion, luxury combo. Just make sure the textures are different.";
        }
        if (containsAny(["navy"])) {
            return "Black and Navy is the modern 'power suit' combo. It’s subtle, dark, and extremely sophisticated. Just ensure the navy is blue enough to not look like a faded black.";
        }
        return random([
            "Black is the ultimate anchor. It makes you look slimmer and sharper. If you're going all black, vary the fabrics—mix denim, cotton, and leather so you don't look flat.",
            "You can pair black with literally anything. For a pop, add 'Taxicab Yellow' or 'Electric Blue' accessories. For elegance, pair it with camel or beige.",
            "Black is safe, but can be boring. If you wear a black shirt, make sure the fit is perfect, or wear a silver chain to break up the darkness."
        ]);
    }

    // --- WHITE ---
    if (containsAny(["white"])) {
        if (containsAny(["jeans", "denim"])) {
            return "White shirt + Blue jeans is the 'James Dean' classic. It never fails. Roll the sleeves for extra points.";
        }
        return random([
            "White reflects light up to your face, making you look awake and fresh. It matches everything, but looks most expensive when paired with Cream or Beige (tonal dressing).",
            "The secret to wearing white: Check the opacity. If we can see your skin through the shirt, layer it with a grey undershirt (not white, grey is invisible under white!).",
            "High contrast: White top + Black pants. Low contrast: White top + Light wash denim. Choose high contrast for authority, low contrast for a chill vibe."
        ]);
    }

    // --- NAVY / DARK BLUE ---
    if (containsAny(["navy", "dark blue", "midnight"])) {
        return random([
            "Navy is the 'friendly black.' It’s authoritative but approachable. It pairs beautifully with brown leather shoes—better than black shoes do.",
            "Navy is a neutral powerhouse. Pair it with Olive Green for a military-inspired look, or with Grey for a pure corporate aesthetic.",
            "If you have a navy blazer, you can wear it with jeans, chinos, or suit trousers. It is the most versatile item a man can own."
        ]);
    }

    // --- GREY / SILVER / CHARCOAL ---
    if (containsAny(["grey", "gray", "silver", "charcoal"])) {
        if (containsAny(["brown"])) {
            return "Grey and brown is an underrated academic look. Think 'professor style.' Charcoal trousers with brown boots is a killer combo.";
        }
        return random([
            "Light grey is casual and athletic; Charcoal is serious and formal. Don't mix them up. Light grey sweatpants? Yes. Charcoal sweatpants? Rare.",
            "Grey allows other colors to shine. If you have a loud neon or bright red piece, anchor it with grey to keep the outfit grounded.",
            "The 'Groufit' (all grey) works if you mix shades. Dark charcoal pants + light heather grey hoodie = intentional style."
        ]);
    }

    // --- BROWN / TAN / CHOCOLATE ---
    if (containsAny(["brown", "chocolate", "mocha"])) {
        return random([
            "Chocolate brown is having a huge moment. It feels warmer and richer than black. Pair it with Cream or Baby Blue for a soft, expensive look.",
            "Dark brown leather jackets or boots improve with age. Pair them with raw denim (dark blue) for a rugged, masculine vibe.",
            "Avoid pairing brown with bright orange unless you want to look like the 70s. Stick to neutrals like white, black, and navy."
        ]);
    }

    // --- BEIGE / CREAM / KHAKI / CAMEL ---
    if (containsAny(["beige", "cream", "khaki", "camel", "tan", "nude"])) {
        return random([
            "Camel coats are an instant upgrade. Wear one over an all-black outfit to look like a movie star.",
            "Beige and Khaki are 'earth tones.' They look best with other earth colors: Olive Green, Rust Orange, and Navy Blue.",
            "Warning: Beige close to your skin tone can make you look naked from a distance. Make sure there is enough contrast with your actual skin."
        ]);
    }

    // --- OLIVE / ARMY GREEN ---
    if (containsAny(["olive", "army", "forest green"])) {
        return random([
            "Olive green is a 'colorful neutral.' You can treat it exactly like grey. It works with denim, black, white, and even mustard yellow.",
            "Olive pants are a great alternative to jeans. They look rugged and masculine, especially with boots.",
            "Pair olive with orange or rust for an autumnal, cozy vibe. Pair it with black for a sleek, modern utility look."
        ]);
    }

    // --- RED / BURGUNDY / MAROON ---
    if (containsAny(["red", "burgundy", "maroon", "crimson", "wine"])) {
        if (containsAny(["burgundy", "maroon", "wine"])) {
            return random([
                "Burgundy is sophisticated and romantic. It pairs incredibly well with Charcoal Grey or Navy. It's the perfect date night color.",
                "Deep red tones look expensive. A burgundy sweater with dark jeans is a low-effort, high-reward outfit."
            ]);
        }
        return random([
            "Bright red is aggressive and energetic. It grabs attention instantly. Use it as an accent (a hat, shoes, or logo) rather than the whole outfit.",
            "Red and Black is a very intense, high-contrast combination. To soften it, try pairing Red with Navy or dark Grey instead."
        ]);
    }

    // --- PINK / ROSE / SALMON ---
    if (containsAny(["pink", "rose", "salmon", "blush"])) {
        return random([
            "Real confidence is wearing pink. Soft pink (pastels) looks amazing with light wash denim or grey trousers.",
            "For a bold look, try 'Dusty Pink' with Olive Green. Sounds weird, but the contrast between the soft pink and rugged green is top-tier fashion.",
            "Avoid neon pink unless it's gym wear. Stick to salmon, coral, or pastel pink for daily wear."
        ]);
    }

    // --- BLUE (LIGHT / ROYAL) ---
    if (containsAny(["light blue", "royal blue", "sky blue", "baby blue"])) {
        return random([
            "Light blue is the best shirt color after white. It makes you look trustworthy. Pair it with beige chinos for a classic 'old money' aesthetic.",
            "Royal blue is electric. It pops against black and white. Don't pair it with other bright colors or you'll look like a crayon box.",
            "Blue on Blue (Double Denim) is stylish IF the shades are different. Light denim shirt + Dark denim jeans = Win."
        ]);
    }

    // --- YELLOW / MUSTARD / GOLD ---
    if (containsAny(["yellow", "mustard", "gold"])) {
        return random([
            "Mustard yellow is the king of casual cool. It looks incredible with Navy Blue (complementary colors).",
            "Bright yellow is risky. It can wash out pale skin. If you love it, keep it away from your face (e.g., shoes or pants) or ensure you have a tan.",
            "Gold jewelry warms up an outfit. Gold clothing? Keep it to accents or evening wear only."
        ]);
    }

    // --- ORANGE / RUST ---
    if (containsAny(["orange", "rust", "terracotta"])) {
        return random([
            "Rust (dark orange) is an amazing color for knitwear. It looks warm and inviting. Pair it with olive green or dark denim.",
            "Bright orange is high-visibility. Use it for 'Streetwear' vibes with camo or black. Avoid wearing it with black for formal events (too Halloween)."
        ]);
    }

    // --- PURPLE / LAVENDER / LILAC ---
    if (containsAny(["purple", "lavender", "violet", "lilac"])) {
        return random([
            "Lavender is trendy right now. It looks surprisingly good with beige or light grey. It’s fresh and youthful.",
            "Deep Purple is the color of royalty. It creates a mysterious vibe when paired with black leather.",
            "Purple and Yellow are opposites on the color wheel. Use them together only for sports jerseys or very loud streetwear looks."
        ]);
    }

    // Grey + White
    if (containsAll(["grey", "white"]) && containsAny(["shirt", "pants"])) {
        return "Grey and white is a clean, minimal combo. Add black accessories to ground it.";
    }
    // ===============================
    // GREETINGS & GENERAL EVENTS (ADD THIS)
    // ===============================
    
    if (containsAny(["hi", "hello", "hey", "start", "good morning", "good evening", "good afternoon", "heyyy" ])) {
        return random([
            "Hey! I'm ready. Ask me about outfits, color matching, or style psychology.",
            "Hello! Tell me where you're going or what item you want to style."
        ]);
    }

    if (containsAny(["wedding", "party", "dinner", "event", "night out"])) {
        return random([
            "For events like that, fit is everything. If it's formal, wear a dark suit or structured dress. If it's casual, a blazer with dark jeans works wonders.",
            "Make sure you know the dress code. Better to be slightly overdressed than underdressed for a big event."
        ]);
    }

    if (containsAny(["casual", "simple", "everyday"])) {
        return random([
            "Casual doesn't mean sloppy. Swap sweatpants for chinos, or a graphic tee for a plain high-quality t-shirt.",
            "Elevate a casual look with clean shoes and a watch. It makes a t-shirt and jeans look intentional."
        ]);
    }
    // ==================================================
    // 🧵 FABRICS & TEXTURES (The "Touch" Section)
    // ==================================================

    if (containsAny(["denim", "jeans"])) {
        if (containsAny(["jacket", "shirt"]) && containsAny(["jeans", "pants"])) {
            return "Double Denim (The Canadian Tuxedo) is cool ONLY if the shades are different. Light wash jacket + Dark wash jeans = Stylish. Same shade = Cowboy costume.";
        }
        return random([
            "Denim is neutral. You can dress it up with a blazer or down with a hoodie.",
            "If your jeans are distressed (ripped), keep the top clean and simple. If the jeans are clean dark wash, you can go wild with the top."
        ]);
    }

    if (containsAny(["leather"])) {
        return random([
            "Leather is a statement. If you wear a leather jacket, keep the pants simple (denim or black trousers).",
            "Don't mix black leather and brown leather in the same outfit (e.g., black jacket, brown boots). It usually clashes."
        ]);
    }

    if (containsAny(["linen"])) {
        return random([
            "The rule of Linen: Embrace the wrinkles. Don't try to iron it perfectly. It's meant to look relaxed and vacation-ready.",
            "Linen matches best with other natural fabrics like cotton or canvas shoes. Avoid shiny synthetic fabrics with linen."
        ]);
    }

    if (containsAny(["velvet", "silk", "satin"])) {
        return random([
            "Shiny fabrics like velvet or silk reflect light and make you look larger. Use them to highlight your best features.",
            "Velvet is strictly for evening wear or parties. Wearing it in the afternoon looks out of place."
        ]);
    }

    // ==================================================
    // 🏁 PATTERNS & PRINTS (The "Visual" Section)
    // ==================================================

    if (containsAny(["stripes", "striped"])) {
        return random([
            "Vertical stripes make you look taller and thinner. Horizontal stripes make you look wider and broader.",
            "If you wear a striped shirt, wear solid pants. Stripes on stripes is a headache to look at."
        ]);
    }

    if (containsAny(["floral", "flower", "print"])) {
        return random([
            "Floral prints are loud. Pair them with one of the colors found INSIDE the print. (e.g., If the flower is red, wear red shoes).",
            "The smaller the print, the dressier it looks. Big, loud Hawaiian prints are strictly casual."
        ]);
    }

    if (containsAny(["check", "plaid", "flannel"])) {
        return random([
            "One checked item at a time. If the pants are plaid, the shirt must be solid.",
            "Buffalo plaid (red/black) is rugged. Glen plaid (grey/white) is business class. Choose your vibe."
        ]);
    }

    // ==================================================
    // 🧑🏿‍🦱 SKIN TONE MATCHING (The "Personal" Touch)
    // ==================================================

    if (containsAny(["skin tone", "complexion", "skin color"])) {
        if (containsAny(["pale", "light", "fair"])) {
            return "If you have pale skin, avoid beige or yellow—it might wash you out. Go for strong contrasts like Navy, Charcoal, or Forest Green.";
        }
        if (containsAny(["dark", "brown", "black skin"])) {
            return "Dark skin tones look incredible in bright colors (Yellow, White, Pastels) and jewel tones (Emerald, Ruby). You can pull off colors others can't.";
        }
        if (containsAny(["medium", "tan", "olive"])) {
            return "Medium or Olive skin tones glow in 'Earth Tones.' Wear Brown, Beige, Mustard, and warm Reds.";
        }
        return "Contrast is key. If you have light skin, wear dark clothes. If you have dark skin, light clothes pop nicely. If you have medium skin, earth tones are your best friend.";
    }
    // ==================================================
    // 💍 JEWELRY & WATCHES (The "Details" Section)
    // ==================================================

    if (containsAny(["jewelry", "necklace", "ring", "earring", "bracelet", "watch", "chain", "accessory"])) {
        
        // 1. GOLD vs SILVER
        if (containsAny(["gold"]) && !containsAny(["silver", "mix"])) {
             return random([
                "Gold jewelry adds warmth. It looks best with earth tones (brown, beige, olive) and warm colors (red, orange).",
                "If you have warm undertones in your skin (veins look green), gold will make you glow. It's the classic choice for luxury."
            ]);
        }
        
        if (containsAny(["silver", "white gold", "platinum"]) && !containsAny(["gold", "mix"])) {
             return random([
                "Silver is sleek and modern. It pairs perfectly with cool tones like grey, navy, blue, and black.",
                "Silver jewelry is often more subtle than gold. It's great for minimal, industrial, or streetwear styles."
            ]);
        }

        // 2. MIXING METALS (The Modern Trend)
        if (containsAny(["mix", "both", "gold and silver"])) {
             return random([
                "Mixing metals is trendy right now. The trick is to have one dominant metal and use the other as an accent.",
                "Yes, you can mix gold and silver! Try a two-tone watch or stack a gold bracelet with a silver cuff. It shows you curated your look."
            ]);
        }

        // 3. WATCHES
        if (containsAny(["watch", "timepiece"])) {
             return random([
                "Rule #1: Match your watch leather to your shoes and belt (Black with Black, Brown with Brown). Metal bands are neutral and go with anything.",
                "A watch is the anchor of an outfit. If you wear a bulky sports watch (G-Shock), keep the outfit casual. Thin leather strap = Formal.",
                "Your watch should fit your wrist size. If the lugs hang over your wrist bone, the watch is too big for you."
            ]);
        }

        // 4. NECKLACES & CHAINS
        if (containsAny(["necklace", "chain", "pendant"])) {
             return random([
                "Necklace length matters. If you're wearing a V-neck, a pendant looks great. If you're wearing a crew neck, wear the chain OVER the shirt for streetwear, or TUCKED for subtle style.",
                "Don't layer too many heavy chains unless you're a rapper. One thin chain + one slightly thicker pendant is the perfect stack."
            ]);
        }
        
         // 5. RINGS
        if (containsAny(["ring"])) {
             return random([
                "For rings, balance is key. Don't put 3 rings on one hand and 0 on the other. Spread the visual weight.",
                "A signet ring on the pinky or ring finger is a classic statement. It says 'refined style' without screaming for attention."
            ]);
        }

        // 6. GENERAL JEWELRY ADVICE (Fallback)
        return random([
            "Coco Chanel said: 'Before you leave the house, look in the mirror and take one thing off.' Don't overdo it.",
            "Jewelry elevates a boring outfit. A white tee and jeans is just clothes. Add a watch and a chain, and it becomes a 'Look'.",
            "Match the vibe: Chunky jewelry goes with streetwear or heavy fabrics (denim/leather). Delicate, thin jewelry goes with formal wear or silk."
        ]);
    }
    // ==================================================
    // 👋 CONVERSATION CLOSERS (Endings & Thanks)
    // ==================================================

    // 1. THANK YOU
    if (containsAny(["thank", "thanks", "thx", "appreciate", "grateful"])) {
        return random([
            "You're welcome! Go turn some heads.",
            "Anytime. Fashion is about confidence, so wear it proudly!",
            "No problem! Let me know if you need help with shoes or accessories next."
        ]);
    }

    // 2. GOODBYE
    if (containsAny(["bye", "goodbye", "see ya", "later", "cya"])) {
        return random([
            "Stay stylish! Come back if you have a wardrobe crisis.",
            "Goodbye! Remember: fit comes first.",
            "See you later! Don't forget to accessorize."
        ]);
    }

    // 3. OKAY / COOL / GOT IT (Confirmations)
    // We check to make sure they aren't asking "Is this okay?" by excluding question words.
    if (containsAny(["okay", "ok", "cool", "great", "awesome", "nice", "alright", "got it"])) {
        if (!containsAny(["is", "does", "will", "can", "should"])) {
            return random([
                "Glad I could help! Do you have any other outfit questions?",
                "Awesome. Let me know if you need more advice.",
                "Perfect. If you change your mind on the outfit, I'm here to help you restyle."
            ]);
        }
    }

    // ==================================================
    // 9. FALLBACK (If no match found)
    // ==================================================
    return random([
        "That's a great fashion question. Could you tell me the occasion or the specific item you're asking about?",
        "I can help with styling, trends, or color matching. Try asking: 'How do I style a grey shirt?' or 'What shoes for a date?'",
        "Fashion is personal! Tell me where you are going (date, work, party) and I'll give you a specific recommendation."
    ]);
    
}


function handleSend() {
    const inputField = document.getElementById("userInput");
    const userText = inputField.value;

    if (userText.trim() === "") return;

    const botReply = getFashionResponse(userText);

    const chatBox = document.getElementById("chatBox");

    chatBox.innerHTML += `
        <div class="user-message">${userText}</div>
        <div class="bot-message">${botReply}</div>
    `;

    inputField.value = "";
}
function clearChat() {
    const chatBox = document.getElementById("chatBox");
    const inputField = document.getElementById("userInput");

    if (chatBox) {
        chatBox.innerHTML = "";
    } else {
        console.error("Error: Couldn't find element with id 'chatBox'");
    }

    if (inputField) {
        inputField.value = "";
    }
}