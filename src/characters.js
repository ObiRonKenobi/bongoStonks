// Character artwork from the two bongo character asset packs.
// Each entry: head goes inside #catHeadGroup; paw parts go inside the matching paw groups.
// Keep mouthIdle and mouthExcited ids: cat.js toggles them while playing.

    export const CHARACTER_ASSETS = {
      penguin: {
        name: 'Penguin',
        head: `
          <!-- Penguin Soft Shadow -->
          <ellipse cx="320" cy="242" rx="115" ry="20" fill="rgba(0,0,0,0.12)" />

          <!-- Penguin Outer Tuxedo Body & Head Tuft -->
          <path
            d="M 216 245 C 212 162, 232 95, 272 78 C 288 71, 304 70, 314 71 C 316 58, 326 56, 326 69 C 332 62, 340 65, 336 74 C 378 82, 428 148, 424 245 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- White Heart-Shaped Face & Belly Mask -->
          <path
            d="M 244 244 C 242 182, 250 112, 286 104 C 304 100, 315 112, 320 122 C 325 112, 336 100, 354 104 C 390 112, 398 182, 396 244 Z"
            fill="#f8fafc"
          />

          <!-- Rosy Cheeks -->
          <ellipse cx="266" cy="148" rx="13" ry="7" fill="#fda4af" opacity="0.65" />
          <ellipse cx="374" cy="148" rx="13" ry="7" fill="#fda4af" opacity="0.65" />

          <!-- Eyes -->
          <g class="char-eyes">
            <circle cx="282" cy="130" r="9.5" fill="#0f172a" />
            <circle cx="285" cy="126.5" r="3" fill="#ffffff" />
            <circle cx="358" cy="130" r="9.5" fill="#0f172a" />
            <circle cx="361" cy="126.5" r="3" fill="#ffffff" />
          </g>

          <!-- Beak: Idle (Closed) -->
          <g id="mouthIdle">
            <path
              d="M 300 142 Q 320 132 340 142 Q 320 160 300 142 Z"
              fill="#fb923c"
              stroke="#0f172a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <path d="M 304 143 Q 320 148 336 143" fill="none" stroke="#9a3412" stroke-width="2.2" stroke-linecap="round" />
          </g>

          <!-- Beak: Excited (Open Happy Chirp) -->
          <g id="mouthExcited" class="hidden">
            <!-- Upper Beak -->
            <path
              d="M 299 141 Q 320 128 341 141 Q 320 147 299 141 Z"
              fill="#fb923c"
              stroke="#0f172a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <!-- Open Mouth / Tongue -->
            <path
              d="M 304 143 Q 320 168 336 143 Z"
              fill="#fb7185"
              stroke="#0f172a"
              stroke-width="3.8"
              stroke-linejoin="round"
            />
          </g>
        `,
        leftPawUp: `
          <!-- Penguin Left Flipper (Raised) -->
          <path
            d="M 224 202 C 194 188, 172 152, 188 134 C 202 119, 232 142, 242 174 C 246 189, 239 205, 224 202 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 196 146 C 206 148, 222 166, 228 186" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" opacity="0.6" />
        `,
        leftPawDown: `
          <!-- Penguin Left Flipper (Smacking Bongo) -->
          <path
            d="M 236 206 C 208 206, 186 226, 198 244 C 210 260, 242 256, 250 234 C 254 220, 248 206, 236 206 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 180 218 L 190 226 M 176 236 L 188 238" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Penguin Right Flipper (Raised) -->
          <path
            d="M 416 202 C 446 188, 468 152, 452 134 C 438 119, 408 142, 398 174 C 394 189, 401 205, 416 202 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 444 146 C 434 148, 418 166, 412 186" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" opacity="0.6" />
        `,
        rightPawDown: `
          <!-- Penguin Right Flipper (Smacking Bongo) -->
          <path
            d="M 404 206 C 432 206, 454 226, 442 244 C 430 260, 398 256, 390 234 C 386 220, 392 206, 404 206 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 460 218 L 450 226 M 464 236 L 452 238" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round" />
        `,
      },

      alligator: {
        name: 'Alligator',
        head: `
          <!-- Alligator Soft Shadow -->
          <ellipse cx="320" cy="242" rx="118" ry="20" fill="rgba(0,0,0,0.12)" />

          <!-- Subtle Back/Shoulder Scales -->
          <path d="M 228 148 L 214 140 L 222 162 Z" fill="#16a34a" stroke="#14532d" stroke-width="4" stroke-linejoin="round" />
          <path d="M 412 148 L 426 140 L 418 162 Z" fill="#16a34a" stroke="#14532d" stroke-width="4" stroke-linejoin="round" />

          <!-- Alligator Body & Iconic Raised Eye Bumps -->
          <path
            d="M 214 245 C 210 175, 224 128, 250 112 C 254 84, 272 68, 290 72 C 304 75, 310 86, 312 96 L 328 96 C 330 86, 336 75, 350 72 C 368 68, 386 84, 390 112 C 416 128, 430 175, 426 245 Z"
            fill="#4ade80"
            stroke="#14532d"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Pale Ribbed Belly -->
          <path
            d="M 258 244 C 258 202, 274 182, 320 182 C 366 182, 382 202, 382 244 Z"
            fill="#dcfce7"
          />
          <path d="M 272 206 Q 320 214 368 206 M 266 226 Q 320 234 374 226" fill="none" stroke="#86efac" stroke-width="3.5" stroke-linecap="round" />

          <!-- Eyes (Sitting in the raised bumps) -->
          <g class="char-eyes">
            <circle cx="286" cy="96" r="13" fill="#fef9c3" stroke="#14532d" stroke-width="3.5" />
            <circle cx="288" cy="96" r="6.5" fill="#14532d" />
            <circle cx="290.5" cy="93.5" r="2.2" fill="#ffffff" />

            <circle cx="354" cy="96" r="13" fill="#fef9c3" stroke="#14532d" stroke-width="3.5" />
            <circle cx="352" cy="96" r="6.5" fill="#14532d" />
            <circle cx="354.5" cy="93.5" r="2.2" fill="#ffffff" />
          </g>

          <!-- Cute Snout Nostrils -->
          <ellipse cx="302" cy="126" rx="4.2" ry="3" fill="#14532d" />
          <ellipse cx="338" cy="126" rx="4.2" ry="3" fill="#14532d" />

          <!-- Rosy Cheeks -->
          <ellipse cx="256" cy="148" rx="11" ry="6" fill="#fda4af" opacity="0.45" />
          <ellipse cx="384" cy="148" rx="11" ry="6" fill="#fda4af" opacity="0.45" />

          <!-- Mouth: Idle (Toothy Friendly Grin) -->
          <g id="mouthIdle">
            <path d="M 272 148 Q 320 166 368 148" fill="none" stroke="#14532d" stroke-width="4.5" stroke-linecap="round" />
            <!-- Two cute little teeth poking out -->
            <path d="M 288 153 L 294 164 L 301 155 Z" fill="#ffffff" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
            <path d="M 339 155 L 346 164 L 352 153 Z" fill="#ffffff" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
          </g>

          <!-- Mouth: Excited (Big Happy Gator Chomp) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 274 146 Q 320 156 366 146 Q 354 178 320 178 Q 286 178 274 146 Z"
              fill="#fb7185"
              stroke="#14532d"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <path d="M 286 149 L 292 159 L 298 151 Z" fill="#ffffff" stroke="#14532d" stroke-width="2" stroke-linejoin="round" />
            <path d="M 342 151 L 348 159 L 354 149 Z" fill="#ffffff" stroke="#14532d" stroke-width="2" stroke-linejoin="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Alligator Left Hand (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#4ade80"
            stroke="#14532d"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Cute Rounded Claws & Palm -->
          <path d="M 192 140 L 185 130 L 198 133 Z" fill="#fef08a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 204 132 L 202 121 L 212 129 Z" fill="#fef08a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 218 134 L 222 124 L 226 136 Z" fill="#fef08a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
          <ellipse cx="210" cy="156" rx="8" ry="6" fill="#dcfce7" opacity="0.85" />
        `,
        leftPawDown: `
          <!-- Alligator Left Hand (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#4ade80"
            stroke="#14532d"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 184 218 L 194 226 M 180 236 L 192 238" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Alligator Right Hand (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#4ade80"
            stroke="#14532d"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Cute Rounded Claws & Palm -->
          <path d="M 448 140 L 455 130 L 442 133 Z" fill="#fef08a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 436 132 L 438 121 L 428 129 Z" fill="#fef08a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 422 134 L 418 124 L 414 136 Z" fill="#fef08a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
          <ellipse cx="430" cy="156" rx="8" ry="6" fill="#dcfce7" opacity="0.85" />
        `,
        rightPawDown: `
          <!-- Alligator Right Hand (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#4ade80"
            stroke="#14532d"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 456 218 L 446 226 M 460 236 L 448 238" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round" />
        `,
      },

      bear: {
        name: 'Bear',
        head: `
          <!-- Bear Soft Shadow -->
          <ellipse cx="320" cy="242" rx="120" ry="20" fill="rgba(0,0,0,0.12)" />

          <!-- Round Bear Ears (Behind Head) -->
          <circle cx="252" cy="84" r="26" fill="#92400e" stroke="#451a03" stroke-width="6" />
          <circle cx="252" cy="84" r="13" fill="#fde68a" />
          <circle cx="388" cy="84" r="26" fill="#92400e" stroke="#451a03" stroke-width="6" />
          <circle cx="388" cy="84" r="13" fill="#fde68a" />

          <!-- Cozy Chubby Bear Body & Head -->
          <path
            d="M 210 245 C 206 164, 230 92, 282 78 C 306 72, 334 72, 358 78 C 410 92, 434 164, 430 245 Z"
            fill="#b45309"
            stroke="#451a03"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Soft Cream Belly Patch -->
          <ellipse cx="320" cy="222" rx="56" ry="34" fill="#fef3c7" opacity="0.45" />

          <!-- Tan Oval Snout -->
          <ellipse cx="320" cy="148" rx="34" ry="24" fill="#fef3c7" stroke="#451a03" stroke-width="3.5" />

          <!-- Rosy Cheeks -->
          <ellipse cx="264" cy="148" rx="12" ry="6.5" fill="#fda4af" opacity="0.5" />
          <ellipse cx="376" cy="148" rx="12" ry="6.5" fill="#fda4af" opacity="0.5" />

          <!-- Eyes -->
          <g class="char-eyes">
            <circle cx="280" cy="126" r="8.5" fill="#291509" />
            <circle cx="283" cy="123" r="2.8" fill="#ffffff" />
            <circle cx="360" cy="126" r="8.5" fill="#291509" />
            <circle cx="363" cy="123" r="2.8" fill="#ffffff" />
          </g>

          <!-- Big Cute Bear Nose -->
          <path
            d="M 308 138 Q 320 132 332 138 Q 332 149 320 151 Q 308 149 308 138 Z"
            fill="#451a03"
          />
          <ellipse cx="316" cy="139" rx="3.5" ry="1.8" fill="#ffffff" opacity="0.35" />

          <!-- Mouth: Idle (Classic Bear Smile) -->
          <g id="mouthIdle">
            <path d="M 320 150 L 320 157 M 307 157 Q 313 164 320 157 Q 327 164 333 157" fill="none" stroke="#451a03" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" />
          </g>

          <!-- Mouth: Excited (Open Happy Roar) -->
          <g id="mouthExcited" class="hidden">
            <path d="M 320 150 L 320 154" stroke="#451a03" stroke-width="3.5" stroke-linecap="round" />
            <path d="M 308 154 Q 320 172 332 154 Z" fill="#fb7185" stroke="#451a03" stroke-width="3.5" stroke-linejoin="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Bear Left Paw (Raised) -->
          <path
            d="M 220 202 C 192 184, 176 150, 198 134 C 218 120, 242 144, 246 174 C 248 188, 238 206, 220 202 Z"
            fill="#b45309"
            stroke="#451a03"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Tan Bear Paw Pads -->
          <ellipse cx="207" cy="154" rx="7.5" ry="6" fill="#fde68a" />
          <circle cx="196" cy="143" r="3.5" fill="#fde68a" />
          <circle cx="207" cy="139" r="3.5" fill="#fde68a" />
          <circle cx="218" cy="144" r="3.5" fill="#fde68a" />
        `,
        leftPawDown: `
          <!-- Bear Left Paw (Smacking Bongo) -->
          <path
            d="M 232 204 C 204 208, 190 232, 204 248 C 218 263, 247 255, 251 232 C 254 216, 246 202, 232 204 Z"
            fill="#b45309"
            stroke="#451a03"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 182 218 L 192 226 M 178 236 L 190 238" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Bear Right Paw (Raised) -->
          <path
            d="M 420 202 C 448 184, 464 150, 442 134 C 422 120, 398 144, 394 174 C 392 188, 402 206, 420 202 Z"
            fill="#b45309"
            stroke="#451a03"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Tan Bear Paw Pads -->
          <ellipse cx="433" cy="154" rx="7.5" ry="6" fill="#fde68a" />
          <circle cx="444" cy="143" r="3.5" fill="#fde68a" />
          <circle cx="433" cy="139" r="3.5" fill="#fde68a" />
          <circle cx="422" cy="144" r="3.5" fill="#fde68a" />
        `,
        rightPawDown: `
          <!-- Bear Right Paw (Smacking Bongo) -->
          <path
            d="M 408 204 C 436 208, 450 232, 436 248 C 422 263, 393 255, 389 232 C 386 216, 394 202, 408 204 Z"
            fill="#b45309"
            stroke="#451a03"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 458 218 L 448 226 M 462 236 L 450 238" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round" />
        `,
      },
      batman: {
        name: 'Batman',
        head: `
          <!-- Batman Soft Shadow -->
          <ellipse cx="320" cy="242" rx="124" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Billowing Dark Cape (Behind Shoulders) -->
          <path
            d="M 192 245 C 194 184, 214 148, 246 146 L 394 146 C 426 148, 446 184, 448 245 Z"
            fill="#0f172a"
            stroke="#334155"
            stroke-width="5"
            stroke-linejoin="round"
          />

          <!-- Armored Grey Batsuit Torso -->
          <path
            d="M 222 245 C 222 186, 242 152, 278 148 L 362 148 C 398 152, 418 186, 418 245 Z"
            fill="#475569"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />

          <!-- Cape Shoulder Clasp / Mantle -->
          <path
            d="M 232 178 Q 272 192 320 176 Q 368 192 408 178 L 394 148 L 246 148 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />

          <!-- Classic Yellow Oval Bat-Symbol on Chest -->
          <ellipse cx="320" cy="204" rx="28" ry="16" fill="#facc15" stroke="#0f172a" stroke-width="3.5" />
          <path
            d="M 299 204 C 304 196, 311 196, 314 201 L 317 195 L 320 199 L 323 195 L 326 201 C 329 196, 336 196, 341 204 C 335 204, 331 207, 329 212 C 326 208, 322 208, 320 213 C 318 208, 314 208, 311 212 C 309 207, 305 204, 299 204 Z"
            fill="#0f172a"
          />

          <!-- Utility Belt Top Edge (Peeking Above Desk) -->
          <rect x="242" y="226" width="156" height="14" rx="4" fill="#eab308" stroke="#0f172a" stroke-width="3.5" />
          <rect x="308" y="224" width="24" height="17" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="3" />
          <line x1="274" y1="227" x2="274" y2="239" stroke="#0f172a" stroke-width="3" />
          <line x1="366" y1="227" x2="366" y2="239" stroke="#0f172a" stroke-width="3" />

          <!-- Cowl & Tall Pointed Bat Ears -->
          <path
            d="M 250 156 C 244 126, 250 100, 260 88 L 263 34 C 264 26, 272 26, 276 34 L 292 78 C 308 73, 332 73, 348 78 L 364 34 C 368 26, 376 26, 377 34 L 380 88 C 390 100, 396 126, 390 156 C 378 176, 352 182, 320 182 C 288 182, 262 176, 250 156 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Subtle Cowl Highlight Rim (Keeps Silhouette Crisp in Dark Mode) -->
          <path
            d="M 267 48 L 282 82 M 373 48 L 358 82"
            fill="none"
            stroke="#475569"
            stroke-width="3"
            stroke-linecap="round"
            opacity="0.7"
          />

          <!-- Exposed Lower Face / Jaw Cutout -->
          <path
            d="M 278 144 L 306 136 L 320 142 L 334 136 L 362 144 C 360 166, 344 176, 320 176 C 296 176, 280 166, 278 144 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="4"
            stroke-linejoin="round"
          />

          <!-- Glowing White Narrowed Bat-Eyes -->
          <g class="char-eyes">
            <path d="M 272 117 L 304 124 L 296 132 L 274 127 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
            <path d="M 368 117 L 336 124 L 344 132 L 366 127 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          </g>

          <!-- Mouth: Idle (Classic Brooding Bat-Frown) -->
          <g id="mouthIdle">
            <path d="M 304 159 Q 320 154 336 159" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited ("I'M BATMAN!" Battle Cry) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 302 153 Q 320 150 338 153 Q 336 168 320 168 Q 304 168 302 153 Z"
              fill="#1e293b"
              stroke="#0f172a"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path d="M 306 154 L 334 154 L 332 158 L 308 158 Z" fill="#ffffff" />
          </g>
        `,
        leftPawUp: `
          <!-- Batman Left Gauntlet (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Iconic Forearm Gauntlet Fins -->
          <path d="M 192 174 L 176 168 L 195 162 Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M 198 188 L 182 184 L 200 176 Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <!-- Knuckle Highlight -->
          <path d="M 200 144 Q 210 138 220 146" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" opacity="0.7" />
        `,
        leftPawDown: `
          <!-- Batman Left Gauntlet (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 204 218 L 190 212 L 208 208 Z" fill="#334155" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Batman Right Gauntlet (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Iconic Forearm Gauntlet Fins -->
          <path d="M 448 174 L 464 168 L 445 162 Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M 442 188 L 458 184 L 440 176 Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <!-- Knuckle Highlight -->
          <path d="M 440 144 Q 430 138 420 146" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" opacity="0.7" />
        `,
        rightPawDown: `
          <!-- Batman Right Gauntlet (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 436 218 L 450 212 L 432 208 Z" fill="#334155" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" />
        `,
      },

      giants: {
        name: 'NY Giants',
        head: `
          <!-- NY Giants Player Soft Shadow -->
          <ellipse cx="320" cy="242" rx="124" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Broad Football Shoulder Pads & Royal Blue Jersey -->
          <path
            d="M 204 245 C 202 184, 218 148, 256 144 L 384 144 C 422 148, 438 184, 436 245 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Shoulder Pad White & Red Trim Stripes -->
          <path d="M 218 176 Q 238 164 252 186" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" />
          <path d="M 218 176 Q 238 164 252 186" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />
          <path d="M 422 176 Q 402 164 388 186" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" />
          <path d="M 422 176 Q 402 164 388 186" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />

          <!-- V-Neck Jersey Collar -->
          <path
            d="M 288 158 L 320 182 L 352 158"
            fill="none"
            stroke="#ffffff"
            stroke-width="6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M 294 156 L 320 176 L 346 156"
            fill="none"
            stroke="#dc2626"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Crisp White Jersey Number on Chest -->
          <text
            x="320"
            y="224"
            text-anchor="middle"
            font-family="Inter, system-ui, sans-serif"
            font-size="40"
            font-weight="900"
            fill="#ffffff"
            stroke="#0b2265"
            stroke-width="2.5"
            paint-order="stroke"
          >10</text>

          <!-- Helmet Back / Ear Holes Silhouette -->
          <circle cx="248" cy="126" r="14" fill="#1e3a8a" stroke="#0f172a" stroke-width="5" />
          <circle cx="392" cy="126" r="14" fill="#1e3a8a" stroke="#0f172a" stroke-width="5" />

          <!-- Glossy Royal Blue Football Helmet Shell -->
          <path
            d="M 244 134 C 240 80, 272 48, 320 48 C 368 48, 400 80, 396 134 C 394 156, 382 170, 368 172 L 272 172 C 258 170, 246 156, 244 134 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Classic Giants Red Center Helmet Stripe -->
          <path
            d="M 311 50 L 329 50 L 327 98 L 313 98 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="2.5"
            stroke-linejoin="round"
          />

          <!-- Helmet Gloss Shine -->
          <path
            d="M 270 76 Q 284 62 302 60"
            fill="none"
            stroke="#93c5fd"
            stroke-width="4.5"
            stroke-linecap="round"
            opacity="0.7"
          />

          <!-- Little White "ny" Decal on Helmet Left Brow -->
          <text
            x="278"
            y="90"
            text-anchor="middle"
            font-family="Inter, system-ui, sans-serif"
            font-size="15"
            font-weight="900"
            fill="#ffffff"
            letter-spacing="-0.5"
          >ny</text>

          <!-- Face Opening -->
          <path
            d="M 264 114 C 264 98, 286 94, 320 94 C 354 94, 376 98, 376 114 C 376 154, 354 174, 320 174 C 286 174, 264 154, 264 114 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />

          <!-- Game-Day Eye Black Strips -->
          <rect x="278" y="132" width="22" height="5.5" rx="2.5" fill="#18181b" />
          <rect x="340" y="132" width="22" height="5.5" rx="2.5" fill="#18181b" />

          <!-- Eyes -->
          <g class="char-eyes">
            <circle cx="290" cy="121" r="8" fill="#0f172a" />
            <circle cx="292.5" cy="118.5" r="2.6" fill="#ffffff" />
            <circle cx="350" cy="121" r="8" fill="#0f172a" />
            <circle cx="352.5" cy="118.5" r="2.6" fill="#ffffff" />
          </g>

          <!-- Mouth: Idle (Confident Game-Day Grin) -->
          <g id="mouthIdle">
            <path d="M 304 146 Q 320 156 336 146" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Hyped Touchdown Cheer) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 303 142 Q 320 140 337 142 Q 334 162 320 162 Q 306 162 303 142 Z"
              fill="#fb7185"
              stroke="#0f172a"
              stroke-width="3.5"
              stroke-linejoin="round"
            />
            <path d="M 307 143 L 333 143 L 331 147 L 309 147 Z" fill="#ffffff" />
          </g>

          <!-- White Chinstrap -->
          <path
            d="M 262 146 Q 282 170 302 172 L 338 172 Q 358 170 378 146"
            fill="none"
            stroke="#ffffff"
            stroke-width="5"
            stroke-linecap="round"
          />
          <rect x="303" y="164" width="34" height="12" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="3" />

          <!-- Classic Grey Facemask Side Bars (Open in center so mouth animates cleanly) -->
          <g fill="none" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 254 134 L 284 140 L 278 158 L 258 152" />
            <path d="M 386 134 L 356 140 L 362 158 L 382 152" />
          </g>
          <g fill="none" stroke="#334155" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 254 134 L 284 140 L 278 158 L 258 152" />
            <path d="M 386 134 L 356 140 L 362 158 L 382 152" />
          </g>
        `,
        leftPawUp: `
          <!-- NY Giants Left Receiver Glove (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#ffffff"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Royal Blue Wrist Cuff & Red Accent -->
          <path d="M 209 193 L 241 180 L 244 196 L 222 204 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 198 154 Q 210 144 224 156" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round" />
          <circle cx="211" cy="166" r="5" fill="#1d4ed8" />
        `,
        leftPawDown: `
          <!-- NY Giants Left Receiver Glove (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#ffffff"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 218 214 L 246 220" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round" />
          <path d="M 212 228 L 242 234" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- NY Giants Right Receiver Glove (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#ffffff"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Royal Blue Wrist Cuff & Red Accent -->
          <path d="M 431 193 L 399 180 L 396 196 L 418 204 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 442 154 Q 430 144 416 156" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round" />
          <circle cx="429" cy="166" r="5" fill="#1d4ed8" />
        `,
        rightPawDown: `
          <!-- NY Giants Right Receiver Glove (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#ffffff"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 422 214 L 394 220" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round" />
          <path d="M 428 228 L 398 234" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round" />
        `,
      },

      goblin: {
        name: 'Goblin',
        head: `
          <!-- Goblin Soft Shadow -->
          <ellipse cx="320" cy="242" rx="122" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Ragged Brown Leather Tunic / Torso -->
          <path
            d="M 220 245 C 222 186, 240 154, 276 148 L 364 148 C 400 154, 418 186, 420 245 Z"
            fill="#78350f"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Tattered Tunic Collar & Cross-Strap -->
          <path
            d="M 264 154 L 296 186 L 320 174 L 344 186 L 376 154"
            fill="#92400e"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />
          <path
            d="M 254 166 L 380 232"
            stroke="#451a03"
            stroke-width="11"
            stroke-linecap="round"
          />
          <path
            d="M 254 166 L 380 232"
            stroke="#b45309"
            stroke-width="3"
            stroke-dasharray="8 8"
            stroke-linecap="round"
          />

          <!-- Shiny Gold Belt Buckle / Loot Medallion -->
          <circle cx="320" cy="204" r="14" fill="#facc15" stroke="#0f172a" stroke-width="4" />
          <circle cx="320" cy="204" r="6" fill="#fef08a" />

          <!-- Giant Pointed Goblin Ears (Left & Right) -->
          <path
            d="M 254 114 C 224 106, 194 94, 174 80 C 186 112, 208 134, 248 142 Z"
            fill="#65a30d"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path
            d="M 244 122 C 222 116, 204 108, 192 98 C 202 118, 218 130, 244 134 Z"
            fill="#4d7c0f"
          />
          <!-- Gold Hoop Earring on Left Ear -->
          <circle cx="204" cy="124" r="8" fill="none" stroke="#facc15" stroke-width="4" />

          <path
            d="M 386 114 C 416 106, 446 94, 466 80 C 454 112, 432 134, 392 142 Z"
            fill="#65a30d"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path
            d="M 396 122 C 418 116, 436 108, 448 98 C 438 118, 422 130, 396 134 Z"
            fill="#4d7c0f"
          />

          <!-- Goblin Head -->
          <path
            d="M 252 136 C 246 92, 274 64, 320 64 C 366 64, 394 92, 388 136 C 384 166, 356 180, 320 180 C 284 180, 256 166, 252 136 Z"
            fill="#84cc16"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Forehead Wrinkles & Subtle Cheek Freckles -->
          <path d="M 302 82 Q 320 77 338 82" fill="none" stroke="#4d7c0f" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />
          <circle cx="272" cy="144" r="3" fill="#4d7c0f" opacity="0.6" />
          <circle cx="281" cy="149" r="2.2" fill="#4d7c0f" opacity="0.6" />
          <circle cx="368" cy="144" r="3" fill="#4d7c0f" opacity="0.6" />
          <circle cx="359" cy="149" r="2.2" fill="#4d7c0f" opacity="0.6" />

          <!-- Glowing Yellow Mischievous Goblin Eyes -->
          <g class="char-eyes">
            <ellipse cx="288" cy="118" rx="13" ry="11" fill="#fde047" stroke="#0f172a" stroke-width="3.5" />
            <ellipse cx="290" cy="118" rx="4" ry="7.5" fill="#0f172a" />
            <circle cx="292.5" cy="114.5" r="2.4" fill="#ffffff" />

            <ellipse cx="352" cy="118" rx="13" ry="11" fill="#fde047" stroke="#0f172a" stroke-width="3.5" />
            <ellipse cx="350" cy="118" rx="4" ry="7.5" fill="#0f172a" />
            <circle cx="352.5" cy="114.5" r="2.4" fill="#ffffff" />
          </g>

          <!-- Furrowed Mischievous Eyebrows -->
          <path d="M 271 102 L 304 109" stroke="#365314" stroke-width="5.5" stroke-linecap="round" />
          <path d="M 369 102 L 336 109" stroke="#365314" stroke-width="5.5" stroke-linecap="round" />

          <!-- Pointy Goblin Nose -->
          <path
            d="M 314 122 Q 320 138 330 134 Q 324 142 313 136 Z"
            fill="#65a30d"
            stroke="#0f172a"
            stroke-width="3.2"
            stroke-linejoin="round"
          />

          <!-- Mouth: Idle (Sneaky Fanged Grin) -->
          <g id="mouthIdle">
            <path d="M 294 150 Q 320 164 346 150" fill="none" stroke="#0f172a" stroke-width="4.2" stroke-linecap="round" />
            <!-- Cute Upward-Pointing Goblin Fangs -->
            <path d="M 302 154 L 306 144 L 311 156 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
            <path d="M 329 156 L 334 144 L 338 154 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          </g>

          <!-- Mouth: Excited (Chaotic Goblin Cackle) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 293 147 Q 320 144 347 147 Q 344 170 320 170 Q 296 170 293 147 Z"
              fill="#7f1d1d"
              stroke="#0f172a"
              stroke-width="3.5"
              stroke-linejoin="round"
            />
            <ellipse cx="320" cy="164" rx="12" ry="5" fill="#fb7185" />
            <path d="M 301 148 L 306 157 L 311 148 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
            <path d="M 329 148 L 334 157 L 339 148 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
            <path d="M 306 165 L 310 156 L 315 166 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
            <path d="M 325 166 L 330 156 L 334 165 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Goblin Left Clawed Hand (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#84cc16"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Ragged Leather Wrist Wrap -->
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#78350f" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Little Sharp Claws -->
          <path d="M 192 146 L 185 135 L 198 140 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 203 137 L 201 125 L 210 135 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 216 138 L 220 127 L 224 140 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Goblin Left Clawed Hand (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#84cc16"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 222 208 L 248 218" stroke="#78350f" stroke-width="7" stroke-linecap="round" />
          <path d="M 204 246 L 195 253 L 209 252 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M 218 254 L 214 263 L 226 256 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#a3e635" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Goblin Right Clawed Hand (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#84cc16"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Ragged Leather Wrist Wrap -->
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#78350f" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Little Sharp Claws -->
          <path d="M 448 146 L 455 135 L 442 140 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 437 137 L 439 125 L 430 135 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M 424 138 L 420 127 L 416 140 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Goblin Right Clawed Hand (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#84cc16"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 418 208 L 392 218" stroke="#78350f" stroke-width="7" stroke-linecap="round" />
          <path d="M 436 246 L 445 253 L 431 252 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M 422 254 L 426 263 L 414 256 Z" fill="#fefce8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#a3e635" stroke-width="3.5" stroke-linecap="round" />
        `,
      },

      spiderman: {
        name: 'Spider-Man',
        head: `
          <!-- Spider-Man Soft Shadow -->
          <ellipse cx="320" cy="242" rx="122" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Blue Suit Torso Base -->
          <path
            d="M 220 245 C 222 186, 240 152, 276 148 L 364 148 C 400 152, 418 186, 420 245 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Red Classic Chest & Shoulder Yoke Panel -->
          <path
            d="M 244 156 C 254 150, 266 148, 278 148 L 362 148 C 374 148, 386 150, 396 156 L 382 245 L 258 245 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />

          <!-- Chest Webbing Lines -->
          <g stroke="#0f172a" stroke-width="2" fill="none" opacity="0.55">
            <path d="M 320 150 L 320 242" />
            <path d="M 284 152 L 272 242" />
            <path d="M 356 152 L 368 242" />
            <path d="M 262 184 Q 320 198 378 184" />
            <path d="M 260 218 Q 320 230 380 218" />
          </g>

          <!-- Iconic Black Chest Spider Emblem -->
          <g fill="#0f172a" stroke="#0f172a" stroke-linecap="round" stroke-linejoin="round">
            <ellipse cx="320" cy="196" rx="6" ry="5" />
            <ellipse cx="320" cy="208" rx="8" ry="10" />
            <path d="M 314 196 L 298 186 L 292 178 M 326 196 L 342 186 L 348 178" fill="none" stroke-width="3" />
            <path d="M 313 201 L 294 198 L 288 206 M 327 201 L 346 198 L 352 206" fill="none" stroke-width="3" />
            <path d="M 313 206 L 296 212 L 292 224 M 327 206 L 344 212 L 348 224" fill="none" stroke-width="3" />
            <path d="M 315 212 L 304 224 L 302 234 M 325 212 L 336 224 L 338 234" fill="none" stroke-width="3" />
          </g>

          <!-- Red Masked Head -->
          <path
            d="M 256 132 C 252 84, 276 54, 320 54 C 364 54, 388 84, 384 132 C 380 166, 354 182, 320 182 C 286 182, 260 166, 256 132 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Subtle Head Web Pattern Radiating from Nose Bridge -->
          <g stroke="#0f172a" stroke-width="2" fill="none" opacity="0.6">
            <!-- Radial Lines -->
            <path d="M 320 124 L 320 56" />
            <path d="M 320 124 L 284 62" />
            <path d="M 320 124 L 356 62" />
            <path d="M 320 124 L 258 96" />
            <path d="M 320 124 L 382 96" />
            <path d="M 320 124 L 260 144" />
            <path d="M 320 124 L 380 144" />
            <path d="M 320 124 L 290 176" />
            <path d="M 320 124 L 350 176" />
            <path d="M 320 124 L 320 180" />
            <!-- Concentric Web Arcs -->
            <path d="M 278 82 Q 320 96 362 82" />
            <path d="M 294 64 Q 320 74 346 64" />
            <path d="M 268 154 Q 320 144 372 154" />
            <path d="M 288 170 Q 320 162 352 170" />
          </g>

          <!-- Iconic Large Expressive White Spider-Man Mask Lenses -->
          <g class="char-eyes">
            <!-- Left Lens -->
            <path
              d="M 268 106 C 274 96, 294 102, 310 122 C 304 138, 282 140, 270 128 C 266 122, 265 112, 268 106 Z"
              fill="#ffffff"
              stroke="#0f172a"
              stroke-width="6.5"
              stroke-linejoin="round"
            />
            <!-- Right Lens -->
            <path
              d="M 372 106 C 366 96, 346 102, 330 122 C 336 138, 358 140, 370 128 C 374 122, 375 112, 372 106 Z"
              fill="#ffffff"
              stroke="#0f172a"
              stroke-width="6.5"
              stroke-linejoin="round"
            />
          </g>

          <!-- Mouth: Idle (Full Mask — Clean Subtle Highlight) -->
          <g id="mouthIdle">
            <path d="M 312 156 Q 320 158 328 156" fill="none" stroke="#991b1b" stroke-width="2.5" stroke-linecap="round" opacity="0.5" />
          </g>

          <!-- Mouth: Excited (Spider-Sense Tingle Zaps Around Head!) -->
          <g id="mouthExcited" class="hidden">
            <path d="M 238 78 L 222 68 L 230 82 L 214 82" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 244 102 L 224 100 L 234 110 L 218 114" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 402 78 L 418 68 L 410 82 L 426 82" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 396 102 L 416 100 L 406 110 L 422 114" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Spider-Man Left Webbed Glove (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Webbing Lines & Web-Shooter Cuff -->
          <path d="M 196 164 Q 214 156 236 168 M 204 146 L 226 188" fill="none" stroke="#0f172a" stroke-width="2.2" opacity="0.65" />
          <path d="M 209 193 L 241 180 L 244 194 L 222 203 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <circle cx="224" cy="191" r="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
        `,
        leftPawDown: `
          <!-- Spider-Man Left Webbed Glove (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 212 222 Q 228 232 246 226 M 224 210 L 226 250" fill="none" stroke="#0f172a" stroke-width="2.2" opacity="0.65" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Spider-Man Right Webbed Glove (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Webbing Lines & Web-Shooter Cuff -->
          <path d="M 444 164 Q 426 156 404 168 M 436 146 L 414 188" fill="none" stroke="#0f172a" stroke-width="2.2" opacity="0.65" />
          <path d="M 431 193 L 399 180 L 396 194 L 418 203 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <circle cx="416" cy="191" r="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
        `,
        rightPawDown: `
          <!-- Spider-Man Right Webbed Glove (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 428 222 Q 412 232 394 226 M 416 210 L 414 250" fill="none" stroke="#0f172a" stroke-width="2.2" opacity="0.65" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round" />
        `,
      },

      optimus: {
        name: 'Optimus Prime',
        head: `
          <!-- Optimus Prime Soft Shadow -->
          <ellipse cx="320" cy="242" rx="134" ry="20" fill="rgba(0,0,0,0.18)" />

          <!-- Twin Silver Exhaust Smokestacks Behind Shoulders -->
          <rect x="200" y="96" width="16" height="92" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="4.5" />
          <path d="M 200 108 L 216 108 M 200 124 L 216 124" stroke="#64748b" stroke-width="3" />
          <rect x="424" y="96" width="16" height="92" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="4.5" />
          <path d="M 424 108 L 440 108 M 424 124 L 440 124" stroke="#64748b" stroke-width="3" />

          <!-- Broad Heroic Red Truck-Cab Chest & Armored Shoulders -->
          <path
            d="M 206 245 L 212 152 L 260 144 L 380 144 L 428 152 L 434 245 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Shoulder Armor Trim Stripes -->
          <rect x="216" y="164" width="22" height="36" rx="4" fill="#b91c1c" stroke="#0f172a" stroke-width="3.5" />
          <rect x="402" y="164" width="22" height="36" rx="4" fill="#b91c1c" stroke="#0f172a" stroke-width="3.5" />

          <!-- Iconic Twin Cyan-Blue Truck Windshield Chest Windows -->
          <rect x="252" y="160" width="60" height="44" rx="6" fill="#38bdf8" stroke="#0f172a" stroke-width="4.5" />
          <path d="M 262 194 L 284 168 M 280 194 L 298 172" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round" opacity="0.8" />

          <rect x="328" y="160" width="60" height="44" rx="6" fill="#38bdf8" stroke="#0f172a" stroke-width="4.5" />
          <path d="M 338 194 L 360 168 M 356 194 L 374 172" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round" opacity="0.8" />

          <!-- Silver Chrome Truck Grille Abs (Peeking Above Desk) -->
          <rect x="274" y="212" width="92" height="30" rx="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="4" />
          <line x1="286" y1="220" x2="354" y2="220" stroke="#475569" stroke-width="3.5" stroke-linecap="round" />
          <line x1="286" y1="229" x2="354" y2="229" stroke="#475569" stroke-width="3.5" stroke-linecap="round" />
          <line x1="286" y1="238" x2="354" y2="238" stroke="#475569" stroke-width="3.5" stroke-linecap="round" />

          <!-- Tall Blue Helmet Side Antennae -->
          <path d="M 254 114 L 244 48 L 260 56 L 266 106 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="4.5" stroke-linejoin="round" />
          <path d="M 386 114 L 396 48 L 380 56 L 374 106 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="4.5" stroke-linejoin="round" />

          <!-- Royal Blue Robotic Helmet Shell -->
          <path
            d="M 258 142 L 262 84 C 266 64, 290 54, 320 54 C 350 54, 374 64, 378 84 L 382 142 L 364 172 L 276 172 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Central Helmet Forehead Crest -->
          <path
            d="M 306 50 L 334 50 L 330 104 L 310 104 Z"
            fill="#2563eb"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />
          <rect x="314" y="60" width="12" height="16" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" />

          <!-- Helmet Side Cheek Guards -->
          <path d="M 258 122 L 278 134 L 278 172 L 258 154 Z" fill="#1e40af" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 382 122 L 362 134 L 362 172 L 382 154 Z" fill="#1e40af" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />

          <!-- Metallic Face Visor Cavity -->
          <rect x="276" y="102" width="88" height="30" rx="5" fill="#0f172a" />

          <!-- Glowing Cyan Autobot Eyes -->
          <g class="char-eyes">
            <path d="M 284 112 L 312 115 L 308 125 L 284 123 Z" fill="#38bdf8" stroke="#bae6fd" stroke-width="1.5" stroke-linejoin="round" />
            <path d="M 356 112 L 328 115 L 332 125 L 356 123 Z" fill="#38bdf8" stroke="#bae6fd" stroke-width="1.5" stroke-linejoin="round" />
          </g>

          <!-- Mouth: Idle (Classic Silver Optimus Faceplate) -->
          <g id="mouthIdle">
            <path
              d="M 278 134 L 320 128 L 362 134 L 356 172 L 320 178 L 284 172 Z"
              fill="#cbd5e1"
              stroke="#0f172a"
              stroke-width="4.5"
              stroke-linejoin="round"
            />
            <line x1="320" y1="129" x2="320" y2="176" stroke="#64748b" stroke-width="3" />
            <path d="M 290 148 L 310 152 M 350 148 L 330 152" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Energon Voice-Modulator Glow on Hit!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 278 134 L 320 128 L 362 134 L 356 172 L 320 178 L 284 172 Z"
              fill="#e2e8f0"
              stroke="#0f172a"
              stroke-width="4.5"
              stroke-linejoin="round"
            />
            <line x1="320" y1="129" x2="320" y2="176" stroke="#38bdf8" stroke-width="4" />
            <path d="M 288 148 L 312 152 M 352 148 L 328 152" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
            <path d="M 292 160 L 312 163 M 348 160 L 328 163" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Optimus Prime Left Armored Fist (Raised) -->
          <path
            d="M 218 202 C 192 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 218 202 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Red Forearm Cuff & Silver Knuckle Plate -->
          <path d="M 206 192 L 241 178 L 244 196 L 220 205 Z" fill="#dc2626" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 196 150 L 218 142 L 226 156 L 204 164 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Optimus Prime Left Armored Fist (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 218 212 L 246 220" stroke="#dc2626" stroke-width="7" stroke-linecap="round" />
          <rect x="206" y="232" width="24" height="10" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Optimus Prime Right Armored Fist (Raised) -->
          <path
            d="M 422 202 C 448 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 422 202 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Red Forearm Cuff & Silver Knuckle Plate -->
          <path d="M 434 192 L 399 178 L 396 196 L 420 205 Z" fill="#dc2626" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 444 150 L 422 142 L 414 156 L 436 164 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Optimus Prime Right Armored Fist (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 422 212 L 394 220" stroke="#dc2626" stroke-width="7" stroke-linecap="round" />
          <rect x="410" y="232" width="24" height="10" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
        `,
      },
      vegeta: {
        name: 'Vegeta',
        head: `
          <!-- Vegeta Soft Shadow -->
          <ellipse cx="320" cy="242" rx="124" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Royal Blue Saiyan Undersuit Torso & Shoulders -->
          <path
            d="M 216 245 C 216 184, 238 150, 276 146 L 364 146 C 402 150, 424 184, 424 245 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- White Saiyan Battle Armor Chestplate -->
          <path
            d="M 250 154 L 390 154 L 382 245 L 258 245 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />

          <!-- Gold Ribbed Shoulder Straps -->
          <path d="M 254 148 L 284 148 L 280 184 L 252 184 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <line x1="254" y1="160" x2="282" y2="160" stroke="#92400e" stroke-width="2.5" />
          <line x1="253" y1="172" x2="281" y2="172" stroke="#92400e" stroke-width="2.5" />

          <path d="M 356 148 L 386 148 L 388 184 L 360 184 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <line x1="358" y1="160" x2="386" y2="160" stroke="#92400e" stroke-width="2.5" />
          <line x1="359" y1="172" x2="387" y2="172" stroke="#92400e" stroke-width="2.5" />

          <!-- Chestplate Seam & Gold Ribbed Midsection -->
          <path d="M 262 192 Q 320 198 378 192" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" />
          <rect x="284" y="204" width="72" height="36" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="4" />
          <line x1="286" y1="215" x2="354" y2="215" stroke="#92400e" stroke-width="3" />
          <line x1="286" y1="227" x2="354" y2="227" stroke="#92400e" stroke-width="3" />

          <!-- Ears -->
          <ellipse cx="264" cy="134" rx="10" ry="13" fill="#fed7aa" stroke="#0f172a" stroke-width="4.5" />
          <ellipse cx="376" cy="134" rx="10" ry="13" fill="#fed7aa" stroke="#0f172a" stroke-width="4.5" />

          <!-- Iconic Tall Flame-Shaped Spiky Saiyan Hair -->
          <path
            d="M 262 126 L 240 82 L 260 88 L 248 40 L 284 64 L 296 14 L 320 46 L 344 14 L 356 64 L 392 40 L 380 88 L 400 82 L 378 126 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Hair Sheen Highlight (Keeps Spikes Crisp in Dark Mode) -->
          <path
            d="M 298 30 L 312 58 M 342 30 L 328 58 M 260 56 L 280 78 M 380 56 L 360 78"
            fill="none"
            stroke="#334155"
            stroke-width="3"
            stroke-linecap="round"
          />

          <!-- Face & Iconic Deep M-Shaped Widow's Peak -->
          <path
            d="M 266 112 C 266 94, 286 84, 304 92 L 320 112 L 336 92 C 354 84, 374 94, 374 112 C 374 156, 348 178, 320 178 C 292 178, 266 156, 266 112 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />

          <!-- Sharp Intense Anime Eyes & Furrowed Brows -->
          <g class="char-eyes">
            <path d="M 278 126 L 308 131 L 304 141 L 281 139 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <circle cx="297" cy="134" r="3.6" fill="#0f172a" />
            <path d="M 362 126 L 332 131 L 336 141 L 359 139 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <circle cx="343" cy="134" r="3.6" fill="#0f172a" />
          </g>
          <path d="M 275 121 L 312 130" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />
          <path d="M 365 121 L 328 130" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />

          <!-- Subtle Anime Nose -->
          <path d="M 320 138 L 317 146 L 323 146" fill="none" stroke="#9a3412" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7" />

          <!-- Mouth: Idle (Proud Saiyan Smirk) -->
          <g id="mouthIdle">
            <path d="M 304 159 Q 322 162 338 153" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Power-Up Saiyan Battle Shout + Aura Sparks!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 302 153 Q 320 149 338 153 Q 336 170 320 170 Q 304 170 302 153 Z"
              fill="#7f1d1d"
              stroke="#0f172a"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
            <path d="M 306 154 L 334 154 L 332 158 L 308 158 Z" fill="#ffffff" />
            <!-- Golden Ki Sparks -->
            <path d="M 232 68 L 222 52 M 408 68 L 418 52 M 320 4 L 320 18" stroke="#facc15" stroke-width="4" stroke-linecap="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Vegeta Left White Saiyan Glove (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 209 193 L 241 180 L 244 195 L 222 204 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 200 148 Q 212 142 222 152" fill="none" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round" />
        `,
        leftPawDown: `
          <!-- Vegeta Left White Saiyan Glove (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#1d4ed8" stroke-width="6.5" stroke-linecap="round" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#facc15" stroke-width="4" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Vegeta Right White Saiyan Glove (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 431 193 L 399 180 L 396 195 L 418 204 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 440 148 Q 428 142 418 152" fill="none" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawDown: `
          <!-- Vegeta Right White Saiyan Glove (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#1d4ed8" stroke-width="6.5" stroke-linecap="round" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#facc15" stroke-width="4" stroke-linecap="round" />
        `,
      },

      zoro: {
        name: 'Roronoa Zoro',
        head: `
          <!-- Zoro Soft Shadow -->
          <ellipse cx="320" cy="242" rx="124" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Katana Hilts Peeking Over Right Shoulder -->
          <g transform="rotate(28 408 144)">
            <rect x="394" y="102" width="14" height="58" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="4" />
            <ellipse cx="401" cy="158" rx="16" ry="5" fill="#facc15" stroke="#0f172a" stroke-width="3.5" />
          </g>

          <!-- Dark Forest-Green Coat & Open Chest -->
          <path
            d="M 212 245 C 214 184, 236 150, 274 146 L 366 146 C 404 150, 426 184, 428 245 Z"
            fill="#14532d"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Open Chest V-Cutout (Skin + Iconic Diagonal Chest Scar) -->
          <path
            d="M 278 148 L 320 226 L 362 148 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />
          <path d="M 294 166 L 334 208" stroke="#991b1b" stroke-width="4" stroke-linecap="round" opacity="0.8" />
          <path d="M 304 183 L 311 177 M 316 196 L 323 190" stroke="#991b1b" stroke-width="2.5" stroke-linecap="round" opacity="0.8" />

          <!-- Coat Lapels & Red Waist Sash Peeking Above Desk -->
          <path d="M 262 152 L 308 232 L 284 238 L 246 168 Z" fill="#166534" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 378 152 L 332 232 L 356 238 L 394 168 Z" fill="#166534" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <rect x="242" y="226" width="156" height="16" rx="4" fill="#b91c1c" stroke="#0f172a" stroke-width="4" />

          <!-- Ears + Iconic 3 Gold Drop Earrings on Left Ear -->
          <ellipse cx="264" cy="134" rx="10" ry="13" fill="#f5cba7" stroke="#0f172a" stroke-width="4.5" />
          <ellipse cx="376" cy="134" rx="10" ry="13" fill="#f5cba7" stroke="#0f172a" stroke-width="4.5" />
          <g fill="#facc15" stroke="#0f172a" stroke-width="2">
            <rect x="371" y="144" width="4.5" height="12" rx="2" />
            <rect x="377" y="146" width="4.5" height="12" rx="2" />
            <rect x="383" y="144" width="4.5" height="12" rx="2" />
          </g>

          <!-- Face -->
          <path
            d="M 266 116 C 266 84, 288 70, 320 70 C 352 70, 374 84, 374 116 C 374 156, 350 178, 320 178 C 290 178, 266 156, 266 116 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />

          <!-- Iconic Spiky Moss-Green Marimo Hair -->
          <path
            d="M 258 118 L 246 92 L 262 84 L 256 60 L 280 64 L 288 42 L 308 54 L 322 36 L 338 54 L 358 44 L 364 66 L 386 64 L 378 88 L 392 98 L 376 118 C 368 96, 348 86, 320 86 C 292 86, 272 96, 258 118 Z"
            fill="#22c55e"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 294 60 L 304 76 M 334 58 L 328 76 M 356 68 L 346 82" stroke="#15803d" stroke-width="3.5" stroke-linecap="round" />

          <!-- Right Eye (Open & Determined) + Left Eye (Closed with Vertical Scar) -->
          <g class="char-eyes">
            <path d="M 278 122 L 308 126 L 304 136 L 281 134 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <circle cx="296" cy="129" r="3.6" fill="#0f172a" />
          </g>
          <!-- Closed Scarred Left Eye -->
          <path d="M 332 128 Q 348 132 362 126" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          <path d="M 349 102 L 344 150" stroke="#991b1b" stroke-width="3.5" stroke-linecap="round" />

          <!-- Sharp Green Eyebrows -->
          <path d="M 275 116 L 310 123" stroke="#15803d" stroke-width="5" stroke-linecap="round" />
          <path d="M 365 116 L 330 123" stroke="#15803d" stroke-width="5" stroke-linecap="round" />

          <!-- Mouth: Idle (Confident Swordsman Grin) -->
          <g id="mouthIdle">
            <path d="M 302 154 Q 320 163 339 152" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Fierce Anime Clenched-Teeth Grin!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 299 151 Q 320 148 341 151 Q 338 167 320 167 Q 302 167 299 151 Z"
              fill="#ffffff"
              stroke="#0f172a"
              stroke-width="3.5"
              stroke-linejoin="round"
            />
            <path d="M 302 158 Q 320 160 338 158" fill="none" stroke="#0f172a" stroke-width="2.5" />
            <line x1="312" y1="150" x2="312" y2="165" stroke="#0f172a" stroke-width="2" />
            <line x1="320" y1="150" x2="320" y2="166" stroke="#0f172a" stroke-width="2" />
            <line x1="328" y1="150" x2="328" y2="165" stroke="#0f172a" stroke-width="2" />
          </g>
        `,
        leftPawUp: `
          <!-- Zoro Left Hand (Raised) with Green Coat Sleeve -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#14532d" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Zoro Left Hand (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#14532d" stroke-width="7" stroke-linecap="round" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#22c55e" stroke-width="4" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Zoro Right Hand (Raised) with Dark Bandana Wrapped on Wrist -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#064e3b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Zoro Right Hand (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#064e3b" stroke-width="7" stroke-linecap="round" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#22c55e" stroke-width="4" stroke-linecap="round" />
        `,
      },

      katarina: {
        name: 'Katarina',
        head: `
          <!-- Katarina Soft Shadow -->
          <ellipse cx="320" cy="242" rx="130" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Twin Curved Noxian Dagger Hilts Behind Shoulders -->
          <path d="M 218 144 L 194 108 L 210 100 L 232 136 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 422 144 L 446 108 L 430 100 L 408 136 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />

          <!-- Long Flowing Crimson Assassin Hair (Back Layer) -->
          <path
            d="M 248 92 C 218 118, 206 184, 202 244 L 438 244 C 434 184, 422 118, 392 92 C 374 62, 350 52, 320 52 C 290 52, 266 62, 248 92 Z"
            fill="#991b1b"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Dark Noxian Leather Armor Torso -->
          <path
            d="M 232 245 C 234 188, 250 156, 282 150 L 358 150 C 390 156, 406 188, 408 245 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />

          <!-- Armored Collar, Metallic Shoulder Pauldron & Cross Straps -->
          <path d="M 246 164 L 278 150 L 288 180 L 254 190 Z" fill="#475569" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 394 164 L 362 150 L 352 180 L 386 190 Z" fill="#475569" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 294 156 L 320 186 L 346 156" fill="#fde6d2" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 268 188 L 372 228 M 372 188 L 268 228" stroke="#64748b" stroke-width="6" stroke-linecap="round" />
          <circle cx="320" cy="208" r="9" fill="#dc2626" stroke="#0f172a" stroke-width="3.5" />

          <!-- Face -->
          <path
            d="M 268 114 C 268 84, 290 72, 320 72 C 350 72, 372 84, 372 114 C 372 152, 348 176, 320 176 C 292 176, 268 152, 268 114 Z"
            fill="#fde6d2"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />

          <!-- Iconic Vertical Crimson Scar Over Left Eye -->
          <path d="M 346 102 L 350 152" stroke="#b91c1c" stroke-width="4" stroke-linecap="round" opacity="0.9" />

          <!-- Sharp Emerald-Green Assassin Eyes with Dark Eyeliner -->
          <g class="char-eyes">
            <path d="M 278 124 Q 294 118 308 128 Q 294 138 280 132 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
            <circle cx="295" cy="128" r="5" fill="#10b981" stroke="#0f172a" stroke-width="1.5" />
            <circle cx="296.5" cy="126.5" r="1.8" fill="#ffffff" />

            <path d="M 362 124 Q 346 118 332 128 Q 346 138 360 132 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
            <circle cx="345" cy="128" r="5" fill="#10b981" stroke="#0f172a" stroke-width="1.5" />
            <circle cx="346.5" cy="126.5" r="1.8" fill="#ffffff" />
          </g>

          <!-- Sweeping Crimson Side Bangs (Front Hair Layer) -->
          <path
            d="M 258 118 C 258 76, 286 56, 320 56 C 354 56, 382 76, 382 118 L 368 106 C 356 90, 336 86, 316 94 C 298 102, 286 120, 268 142 C 260 134, 258 126, 258 118 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M 294 72 Q 320 64 348 76" fill="none" stroke="#f87171" stroke-width="4" stroke-linecap="round" opacity="0.65" />

          <!-- Mouth: Idle (Confident Noxian Smirk) -->
          <g id="mouthIdle">
            <path d="M 306 154 Q 320 160 336 151" fill="none" stroke="#991b1b" stroke-width="4.2" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Death Lotus Battle Grin!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 304 150 Q 320 148 336 150 Q 333 166 320 166 Q 307 166 304 150 Z"
              fill="#7f1d1d"
              stroke="#0f172a"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path d="M 308 151 L 332 151 L 330 155 L 310 155 Z" fill="#ffffff" />
          </g>
        `,
        leftPawUp: `
          <!-- Katarina Left Dark Leather Glove (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 209 193 L 241 180 L 244 195 L 222 204 Z" fill="#991b1b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 196 152 L 218 144 L 224 156 L 202 164 Z" fill="#64748b" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Katarina Left Dark Leather Glove (Smacking Bongo) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#991b1b" stroke-width="6.5" stroke-linecap="round" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#ef4444" stroke-width="4" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Katarina Right Dark Leather Glove (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 431 193 L 399 180 L 396 195 L 418 204 Z" fill="#991b1b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 444 152 L 422 144 L 416 156 L 438 164 Z" fill="#64748b" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Katarina Right Dark Leather Glove (Smacking Bongo) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#991b1b" stroke-width="6.5" stroke-linecap="round" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#ef4444" stroke-width="4" stroke-linecap="round" />
        `,
      },

      itadori: {
        name: 'Yuji Itadori',
        head: `
          <!-- Yuji Itadori Soft Shadow -->
          <ellipse cx="320" cy="242" rx="124" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Dark Navy Jujutsu High Uniform Jacket -->
          <path
            d="M 218 245 C 220 184, 240 152, 276 148 L 364 148 C 400 152, 420 184, 422 245 Z"
            fill="#1e293b"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Signature Red Hoodie Collar Bunched Around Neck -->
          <path
            d="M 262 150 C 266 178, 290 194, 320 194 C 350 194, 374 178, 378 150 C 362 158, 342 162, 320 162 C 298 162, 278 158, 262 150 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M 284 176 Q 320 188 356 176" fill="none" stroke="#991b1b" stroke-width="3.5" stroke-linecap="round" />

          <!-- Gold Jujutsu High Uniform Swirl Button & Center Seam -->
          <line x1="320" y1="194" x2="320" y2="242" stroke="#0f172a" stroke-width="4" />
          <circle cx="348" cy="204" r="7.5" fill="#facc15" stroke="#0f172a" stroke-width="3" />

          <!-- Dark Undercut Hair Sides Behind Ears -->
          <path d="M 258 106 L 264 148 L 280 144 L 274 106 Z" fill="#18181b" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 382 106 L 376 148 L 360 144 L 366 106 Z" fill="#18181b" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />

          <!-- Ears -->
          <ellipse cx="264" cy="134" rx="10" ry="12" fill="#fed7aa" stroke="#0f172a" stroke-width="4.5" />
          <ellipse cx="376" cy="134" rx="10" ry="12" fill="#fed7aa" stroke="#0f172a" stroke-width="4.5" />

          <!-- Face -->
          <path
            d="M 268 114 C 268 82, 290 70, 320 70 C 350 70, 372 82, 372 114 C 372 154, 348 176, 320 176 C 292 176, 268 154, 268 114 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />

          <!-- Iconic Spiky Salmon-Pink Hair -->
          <path
            d="M 256 116 L 248 84 L 266 80 L 264 52 L 288 60 L 298 36 L 316 54 L 332 34 L 346 58 L 368 48 L 370 76 L 390 80 L 382 116 L 366 96 L 352 110 L 338 92 L 320 112 L 302 92 L 288 110 L 274 96 Z"
            fill="#f472b6"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M 294 64 Q 320 56 346 66" fill="none" stroke="#fbcfe8" stroke-width="4" stroke-linecap="round" opacity="0.7" />

          <!-- Warm Amber Anime Eyes + Iconic Under-Eye Sukuna Slit Marks -->
          <g class="char-eyes">
            <ellipse cx="292" cy="128" rx="10" ry="11" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" />
            <circle cx="294" cy="129" r="6" fill="#92400e" />
            <circle cx="294" cy="129" r="3" fill="#0f172a" />
            <circle cx="296.5" cy="125.5" r="2.2" fill="#ffffff" />

            <ellipse cx="348" cy="128" rx="10" ry="11" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" />
            <circle cx="346" cy="129" r="6" fill="#92400e" />
            <circle cx="346" cy="129" r="3" fill="#0f172a" />
            <circle cx="348.5" cy="125.5" r="2.2" fill="#ffffff" />
          </g>
          <!-- Distinctive Little Curved Slit Lines Under Eyes -->
          <path d="M 284 143 Q 292 146 300 143" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
          <path d="M 340 143 Q 348 146 356 143" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />

          <!-- Mouth: Idle (Friendly Energetic Yuji Grin) -->
          <g id="mouthIdle">
            <path d="M 304 154 Q 320 165 336 154" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Black Flash / Divergent Fist Hype Shout!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 302 150 Q 320 148 338 150 Q 335 168 320 168 Q 305 168 302 150 Z"
              fill="#fb7185"
              stroke="#0f172a"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
            <path d="M 306 151 L 334 151 L 332 155 L 308 155 Z" fill="#ffffff" />
          </g>
        `,
        leftPawUp: `
          <!-- Itadori Left Fist (Raised) with Dark Navy Sleeve -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Itadori Left Fist (Smacking Bongo with Cyan Cursed Energy!) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#1e293b" stroke-width="7" stroke-linecap="round" />
          <path d="M 178 218 L 193 227 M 174 238 L 190 241" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Itadori Right Fist (Raised) with Dark Navy Sleeve -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Itadori Right Fist (Smacking Bongo with Cyan Cursed Energy!) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#fed7aa"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#1e293b" stroke-width="7" stroke-linecap="round" />
          <path d="M 462 218 L 447 227 M 466 238 L 450 241" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" />
        `,
      },

      chunli: {
        name: 'Chun-Li',
        head: `
          <!-- Chun-Li Soft Shadow -->
          <ellipse cx="320" cy="242" rx="124" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Flowing White Silk Ribbons Behind Ox-Horn Buns -->
          <path d="M 244 102 C 228 134, 224 166, 214 196 L 234 198 C 242 168, 246 138, 258 106 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 396 102 C 412 134, 416 166, 426 196 L 406 198 C 398 168, 394 138, 382 106 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />

          <!-- Classic Royal Blue Qipao with Puffy White Shoulders & Gold Trim -->
          <path
            d="M 224 245 C 226 186, 244 154, 278 148 L 362 148 C 396 154, 414 186, 416 245 Z"
            fill="#2563eb"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />
          <!-- Puffy White Shoulder Accents -->
          <ellipse cx="246" cy="176" rx="22" ry="18" fill="#f8fafc" stroke="#0f172a" stroke-width="4.5" />
          <ellipse cx="394" cy="176" rx="22" ry="18" fill="#f8fafc" stroke="#0f172a" stroke-width="4.5" />

          <!-- High Mandarin Collar & Gold Qipao Piping -->
          <rect x="292" y="144" width="56" height="22" rx="6" fill="#2563eb" stroke="#0f172a" stroke-width="4.5" />
          <path d="M 294 154 L 346 154" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" />
          <path d="M 278 164 Q 320 184 362 164" fill="none" stroke="#facc15" stroke-width="4.5" stroke-linecap="round" />
          <path d="M 320 174 L 320 242" stroke="#facc15" stroke-width="4" stroke-linecap="round" />
          <path d="M 294 198 Q 320 212 346 198" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" />

          <!-- Iconic Twin Ox-Horn Hair Buns (White Silk Covers + Gold Trim) -->
          <circle cx="256" cy="86" r="27" fill="#f8fafc" stroke="#0f172a" stroke-width="5.5" />
          <path d="M 238 96 Q 256 106 274 96" fill="none" stroke="#facc15" stroke-width="4.5" stroke-linecap="round" />
          <circle cx="384" cy="86" r="27" fill="#f8fafc" stroke="#0f172a" stroke-width="5.5" />
          <path d="M 366 96 Q 384 106 402 96" fill="none" stroke="#facc15" stroke-width="4.5" stroke-linecap="round" />

          <!-- Face -->
          <path
            d="M 268 114 C 268 82, 290 70, 320 70 C 350 70, 372 82, 372 114 C 372 152, 348 174, 320 174 C 292 174, 268 152, 268 114 Z"
            fill="#fde6d2"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />

          <!-- Dark Brown Hair Cap & Center-Parted Bangs -->
          <path
            d="M 264 114 C 264 76, 288 60, 320 60 C 352 60, 376 76, 376 114 L 364 100 C 350 88, 332 88, 320 100 C 308 88, 290 88, 276 100 Z"
            fill="#1e1b4b"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M 294 74 Q 320 68 346 74" fill="none" stroke="#475569" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />

          <!-- Bright Expressive Brown Eyes -->
          <g class="char-eyes">
            <ellipse cx="292" cy="126" rx="10" ry="11" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" />
            <circle cx="294" cy="127" r="6" fill="#78350f" />
            <circle cx="294" cy="127" r="3" fill="#0f172a" />
            <circle cx="296.5" cy="123.5" r="2.2" fill="#ffffff" />

            <ellipse cx="348" cy="126" rx="10" ry="11" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" />
            <circle cx="346" cy="127" r="6" fill="#78350f" />
            <circle cx="346" cy="127" r="3" fill="#0f172a" />
            <circle cx="348.5" cy="123.5" r="2.2" fill="#ffffff" />
          </g>
          <ellipse cx="276" cy="142" rx="7" ry="4" fill="#fda4af" opacity="0.5" />
          <ellipse cx="364" cy="142" rx="7" ry="4" fill="#fda4af" opacity="0.5" />

          <!-- Mouth: Idle (Confident Martial Artist Smile) -->
          <g id="mouthIdle">
            <path d="M 306 150 Q 320 160 334 150" fill="none" stroke="#0f172a" stroke-width="3.8" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Kikoken Battle Shout!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 304 148 Q 320 146 336 148 Q 333 164 320 164 Q 307 164 304 148 Z"
              fill="#fb7185"
              stroke="#0f172a"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
            <path d="M 308 149 L 332 149 L 330 153 L 310 153 Z" fill="#ffffff" />
          </g>
        `,
        leftPawUp: `
          <!-- Chun-Li Left Hand (Raised) with Iconic Spiked Bracelet -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#fde6d2"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 207 192 L 241 178 L 245 196 L 222 206 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Bracelet Spikes -->
          <path d="M 212 188 L 204 178 L 220 184 M 234 181 L 246 170 L 240 185" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Chun-Li Left Hand (Smacking Bongo with Kikoken Sparks) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#fde6d2"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#1e293b" stroke-width="8" stroke-linecap="round" />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#60a5fa" stroke-width="4" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Chun-Li Right Hand (Raised) with Iconic Spiked Bracelet -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#fde6d2"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 433 192 L 399 178 L 395 196 L 418 206 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Bracelet Spikes -->
          <path d="M 428 188 L 436 178 L 420 184 M 406 181 L 394 170 L 400 185" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Chun-Li Right Hand (Smacking Bongo with Kikoken Sparks) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#fde6d2"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#1e293b" stroke-width="8" stroke-linecap="round" />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#60a5fa" stroke-width="4" stroke-linecap="round" />
        `,
      },

      ryu: {
        name: 'Ryu',
        head: `
          <!-- Ryu Soft Shadow -->
          <ellipse cx="320" cy="242" rx="124" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Fluttering Red Headband (Hachimaki) Tails -->
          <path d="M 374 96 C 402 92, 418 106, 430 120 L 412 128 C 400 116, 388 110, 370 112 Z" fill="#dc2626" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 372 106 C 394 114, 406 130, 414 148 L 396 150 C 388 134, 380 124, 368 118 Z" fill="#b91c1c" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />

          <!-- Muscled Shoulders & Classic Sleeveless White Karate Gi -->
          <path
            d="M 212 245 C 214 184, 236 150, 274 146 L 366 146 C 404 150, 426 184, 428 245 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />
          <path
            d="M 240 245 L 244 156 L 284 148 L 320 212 L 356 148 L 396 156 L 400 245 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Gi Lapel Overlap & Black Belt Peeking Above Desk -->
          <path d="M 284 150 L 336 226 M 356 150 L 316 208" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" />
          <path d="M 284 150 L 334 224 M 356 150 L 318 206" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          <rect x="242" y="226" width="156" height="16" rx="4" fill="#18181b" stroke="#0f172a" stroke-width="4" />

          <!-- Ears -->
          <ellipse cx="264" cy="134" rx="10" ry="12" fill="#f5cba7" stroke="#0f172a" stroke-width="4.5" />
          <ellipse cx="376" cy="134" rx="10" ry="12" fill="#f5cba7" stroke="#0f172a" stroke-width="4.5" />

          <!-- Face -->
          <path
            d="M 266 116 C 266 84, 288 70, 320 70 C 352 70, 374 84, 374 116 C 374 156, 350 178, 320 178 C 290 178, 266 156, 266 116 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />

          <!-- Spiky Dark Karate Hair -->
          <path
            d="M 262 104 L 252 78 L 272 74 L 274 50 L 296 60 L 312 40 L 328 56 L 348 44 L 358 66 L 382 64 L 376 86 L 386 96 L 376 106 Z"
            fill="#18181b"
            stroke="#020617"
            stroke-width="5"
            stroke-linejoin="round"
          />

          <!-- Iconic Red Headband Wrapped Tightly Across Forehead -->
          <path
            d="M 262 96 Q 320 88 378 96 L 376 114 Q 320 106 264 114 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />

          <!-- Intense Focused Eyes & Thick Dark Brows -->
          <g class="char-eyes">
            <path d="M 278 124 L 308 128 L 304 138 L 281 136 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <circle cx="296" cy="131" r="3.8" fill="#0f172a" />
            <path d="M 362 124 L 332 128 L 336 138 L 359 136 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <circle cx="344" cy="131" r="3.8" fill="#0f172a" />
          </g>
          <path d="M 275 119 L 312 126" stroke="#18181b" stroke-width="5.5" stroke-linecap="round" />
          <path d="M 365 119 L 328 126" stroke="#18181b" stroke-width="5.5" stroke-linecap="round" />

          <!-- Mouth: Idle (Stoic Warrior Determination) -->
          <g id="mouthIdle">
            <path d="M 304 156 Q 320 153 336 156" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (HADOUKEN! Battle Shout!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 301 151 Q 320 148 339 151 Q 336 168 320 168 Q 304 168 301 151 Z"
              fill="#7f1d1d"
              stroke="#0f172a"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
            <path d="M 306 152 L 334 152 L 332 156 L 308 156 Z" fill="#ffffff" />
          </g>
        `,
        leftPawUp: `
          <!-- Ryu Left Classic Red Fighting Glove (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#f5cba7" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 198 150 Q 210 144 220 154" fill="none" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round" />
        `,
        leftPawDown: `
          <!-- Ryu Left Classic Red Fighting Glove (Smacking Bongo + Hadouken Sparks) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#f5cba7" stroke-width="6.5" stroke-linecap="round" />
          <path d="M 178 218 L 193 227 M 174 238 L 190 241" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Ryu Right Classic Red Fighting Glove (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#f5cba7" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 442 150 Q 430 144 420 154" fill="none" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round" />
        `,
        rightPawDown: `
          <!-- Ryu Right Classic Red Fighting Glove (Smacking Bongo + Hadouken Sparks) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#dc2626"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#f5cba7" stroke-width="6.5" stroke-linecap="round" />
          <path d="M 462 218 L 447 227 M 466 238 L 450 241" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" />
        `,
      },

      raiden: {
        name: 'Raiden',
        head: `
          <!-- Raiden Soft Shadow -->
          <ellipse cx="320" cy="242" rx="126" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- White Sleeveless Tunic & Royal Blue Vest -->
          <path
            d="M 212 245 C 214 184, 236 150, 274 146 L 366 146 C 404 150, 426 184, 428 245 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />
          <!-- Iconic Blue MK Vest / Tabard -->
          <path
            d="M 254 150 L 386 150 L 372 245 L 268 245 Z"
            fill="#1d4ed8"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M 284 152 L 320 216 L 356 152 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <path d="M 268 152 L 284 242 M 372 152 L 356 242" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />
          <!-- Black Sash Belt -->
          <rect x="256" y="226" width="128" height="16" rx="4" fill="#0f172a" />

          <!-- Black Cowl / Hood Framing Face -->
          <path
            d="M 258 106 C 258 84, 286 78, 320 78 C 354 78, 382 84, 382 106 C 382 156, 356 184, 320 184 C 284 184, 258 156, 258 106 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="5"
          />

          <!-- Face Inside Cowl -->
          <path
            d="M 274 114 C 274 96, 294 92, 320 92 C 346 92, 366 96, 366 114 C 366 150, 344 172, 320 172 C 296 172, 274 150, 274 114 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="4"
          />

          <!-- Iconic Wide Conical Woven Straw Hat -->
          <path
            d="M 192 104 Q 320 122 448 104 L 320 34 Z"
            fill="#d97706"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 224 96 Q 320 108 416 96 M 256 76 Q 320 84 384 76 M 288 56 Q 320 60 352 56" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round" opacity="0.75" />
          <path d="M 208 104 Q 320 120 432 104" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" opacity="0.65" />

          <!-- Glowing Electric White-Cyan Thunder God Eyes -->
          <g class="char-eyes">
            <path d="M 282 126 L 310 131 L 306 139 L 284 136 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.8" stroke-linejoin="round" />
            <path d="M 358 126 L 330 131 L 334 139 L 356 136 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.8" stroke-linejoin="round" />
          </g>

          <!-- Mouth: Idle (Stoic Thunder God) -->
          <g id="mouthIdle">
            <path d="M 306 154 Q 320 151 334 154" fill="none" stroke="#0f172a" stroke-width="3.8" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited (Thunder Shout + Crackling Hat Lightning!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 304 149 Q 320 146 336 149 Q 333 164 320 164 Q 307 164 304 149 Z"
              fill="#0f172a"
              stroke="#38bdf8"
              stroke-width="2.8"
              stroke-linejoin="round"
            />
            <!-- Lightning Bolts Around Hat -->
            <path d="M 218 68 L 202 82 L 214 84 L 198 98" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 422 68 L 438 82 L 426 84 L 442 98" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Raiden Left Hand (Raised) with Blue/Black Bracer -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Raiden Left Hand (Smacking Bongo with Lightning Arcs!) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#1d4ed8" stroke-width="7" stroke-linecap="round" />
          <path d="M 176 216 L 190 226 L 182 232 L 194 244" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        `,
        rightPawUp: `
          <!-- Raiden Right Hand (Raised) with Blue/Black Bracer -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Raiden Right Hand (Smacking Bongo with Lightning Arcs!) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#f5cba7"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#1d4ed8" stroke-width="7" stroke-linecap="round" />
          <path d="M 464 216 L 450 226 L 458 232 L 446 244" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        `,
      },

      scorpion: {
        name: 'Scorpion',
        head: `
          <!-- Scorpion Soft Shadow -->
          <ellipse cx="320" cy="242" rx="126" ry="20" fill="rgba(0,0,0,0.16)" />

          <!-- Twin Crossed Katana Hilts Peeking Over Shoulders -->
          <g transform="rotate(-28 242 136)">
            <rect x="234" y="88" width="13" height="58" rx="3" fill="#18181b" stroke="#0f172a" stroke-width="4" />
            <ellipse cx="240.5" cy="144" rx="15" ry="4.5" fill="#facc15" stroke="#0f172a" stroke-width="3" />
          </g>
          <g transform="rotate(28 398 136)">
            <rect x="393" y="88" width="13" height="58" rx="3" fill="#18181b" stroke="#0f172a" stroke-width="4" />
            <ellipse cx="399.5" cy="144" rx="15" ry="4.5" fill="#facc15" stroke="#0f172a" stroke-width="3" />
          </g>

          <!-- Black Shirai Ryu Ninja Undersuit -->
          <path
            d="M 214 245 C 216 184, 238 150, 276 146 L 364 146 C 402 150, 424 184, 426 245 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Iconic Yellow Quilted V-Vest & Shoulder Guards -->
          <path
            d="M 238 154 L 278 148 L 320 224 L 362 148 L 402 154 L 382 245 L 258 245 Z"
            fill="#eab308"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M 278 150 L 320 224 L 362 150 Z" fill="#18181b" stroke="#0f172a" stroke-width="4.5" stroke-linejoin="round" />
          <!-- Quilted Vest Lines -->
          <path d="M 252 174 L 284 180 M 256 194 L 294 200 M 388 174 L 356 180 M 384 194 L 346 200" stroke="#a16207" stroke-width="3" stroke-linecap="round" />

          <!-- Yellow & Black Ninja Hood -->
          <path
            d="M 260 116 C 260 72, 286 58, 320 58 C 354 58, 380 72, 380 116 C 380 158, 354 182, 320 182 C 286 182, 260 158, 260 116 Z"
            fill="#eab308"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Black Inner Hood Trim -->
          <path
            d="M 272 114 C 272 86, 292 78, 320 78 C 348 78, 368 86, 368 114 L 364 134 L 276 134 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="4"
          />

          <!-- Exposed Upper Face Strip + Glowing White Specter Eyes -->
          <path d="M 276 108 Q 320 100 364 108 L 362 134 Q 320 142 278 134 Z" fill="#e5b893" stroke="#0f172a" stroke-width="3.5" />
          <g class="char-eyes">
            <path d="M 282 116 L 310 122 L 306 130 L 284 127 Z" fill="#fef9c3" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <path d="M 358 116 L 330 122 L 334 130 L 356 127 Z" fill="#fef9c3" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          </g>

          <!-- Iconic V-Shaped Yellow Ninja Face Mask (Idle) -->
          <g id="mouthIdle">
            <path
              d="M 272 130 Q 320 138 368 130 L 356 170 L 320 184 L 284 170 Z"
              fill="#facc15"
              stroke="#0f172a"
              stroke-width="4.5"
              stroke-linejoin="round"
            />
            <path d="M 294 148 L 312 154 M 298 160 L 312 165 M 346 148 L 328 154 M 342 160 L 328 165" stroke="#a16207" stroke-width="3" stroke-linecap="round" />
          </g>

          <!-- Mask: Excited (Hellfire Glow — "GET OVER HERE!") -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 272 130 Q 320 138 368 130 L 356 170 L 320 184 L 284 170 Z"
              fill="#facc15"
              stroke="#f97316"
              stroke-width="4.5"
              stroke-linejoin="round"
            />
            <!-- Glowing Hellfire Vent Slits + Flame Sparks -->
            <path d="M 294 148 L 312 154 M 298 160 L 312 165 M 346 148 L 328 154 M 342 160 L 328 165" stroke="#ea580c" stroke-width="3.8" stroke-linecap="round" />
            <path d="M 250 74 Q 242 56 256 48 Q 258 64 264 68" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round" />
            <path d="M 390 74 Q 398 56 384 48 Q 382 64 376 68" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Scorpion Left Black Ninja Glove with Yellow Gauntlet (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#eab308" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 196 150 L 218 142 L 224 154 L 202 162 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Scorpion Left Ninja Glove (Smacking Bongo with Hellfire Sparks!) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#eab308" stroke-width="7" stroke-linecap="round" />
          <path d="M 178 218 L 193 227 M 174 238 L 190 241" stroke="#f97316" stroke-width="4.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Scorpion Right Black Ninja Glove with Yellow Gauntlet (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#eab308" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 444 150 L 422 142 L 416 154 L 438 162 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Scorpion Right Ninja Glove (Smacking Bongo with Hellfire Sparks!) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#eab308" stroke-width="7" stroke-linecap="round" />
          <path d="M 462 218 L 447 227 M 466 238 L 450 241" stroke="#f97316" stroke-width="4.5" stroke-linecap="round" />
        `,
      },

      spawn: {
        name: 'Spawn',
        head: `
          <!-- Spawn Soft Shadow -->
          <ellipse cx="320" cy="242" rx="142" ry="20" fill="rgba(0,0,0,0.22)" />

          <!-- Massive Flowing Crimson Cape & High Spiked Collar -->
          <path
            d="M 186 245 C 188 164, 212 104, 232 54 L 284 114 L 356 114 L 408 54 C 428 104, 452 164, 454 245 Z"
            fill="#b91c1c"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />
          <!-- Inner Red Cape Collar Highlights -->
          <path d="M 236 74 L 274 126 M 404 74 L 366 126" stroke="#ef4444" stroke-width="4" stroke-linecap="round" opacity="0.7" />
          <path d="M 206 238 C 210 186, 224 148, 242 124 M 434 238 C 430 186, 416 148, 398 124" fill="none" stroke="#7f1d1d" stroke-width="5" stroke-linecap="round" />

          <!-- Black Symbiote Suit Torso -->
          <path
            d="M 228 245 C 230 184, 250 152, 282 146 L 358 146 C 390 152, 410 184, 412 245 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Iconic Jagged White Symbiote Chest Pattern -->
          <path
            d="M 262 158 L 286 154 L 320 198 L 354 154 L 378 158 L 362 244 L 340 244 L 348 194 L 320 226 L 292 194 L 300 244 L 278 244 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="3.5"
            stroke-linejoin="round"
          />

          <!-- Silver Cape Chains & Twin Skull Clasps -->
          <path d="M 266 168 Q 320 194 374 168" fill="none" stroke="#94a3b8" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 6" />
          <path d="M 266 168 Q 320 194 374 168" fill="none" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="6 6" />
          <circle cx="264" cy="166" r="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="260.5" cy="164" r="2.2" fill="#0f172a" />
          <circle cx="267.5" cy="164" r="2.2" fill="#0f172a" />
          <circle cx="376" cy="166" r="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="372.5" cy="164" r="2.2" fill="#0f172a" />
          <circle cx="379.5" cy="164" r="2.2" fill="#0f172a" />

          <!-- Black Symbiote Masked Head -->
          <path
            d="M 266 114 C 266 72, 290 60, 320 60 C 350 60, 374 72, 374 114 C 374 156, 350 180, 320 180 C 290 180, 266 156, 266 114 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="5.5"
            stroke-linejoin="round"
          />

          <!-- Iconic Angular White Mask Pattern Around Eyes & Chin -->
          <path
            d="M 272 110 L 306 116 L 320 132 L 334 116 L 368 110 L 364 148 L 334 138 L 320 174 L 306 138 L 276 148 Z"
            fill="#f8fafc"
            stroke="#0f172a"
            stroke-width="3.5"
            stroke-linejoin="round"
          />

          <!-- Glowing Neon-Green Necroplasm Eyes -->
          <g class="char-eyes">
            <path d="M 280 118 L 311 127 L 305 137 L 282 132 Z" fill="#4ade80" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <path d="M 360 118 L 329 127 L 335 137 L 358 132 Z" fill="#4ade80" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          </g>

          <!-- Mask Idle State (Subtle Brooding Brow Shadow) -->
          <g id="mouthIdle">
            <path d="M 312 152 L 320 158 L 328 152" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" opacity="0.6" />
          </g>

          <!-- Mask Excited State (Neon-Green Necroplasm Energy Flare!) -->
          <g id="mouthExcited" class="hidden">
            <path d="M 278 117 L 312 127 L 305 138 L 281 132 Z" fill="#86efac" stroke="#22c55e" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M 362 117 L 328 127 L 335 138 L 359 132 Z" fill="#86efac" stroke="#22c55e" stroke-width="3.5" stroke-linejoin="round" />
            <!-- Necroplasm Energy Sparks Around Collar -->
            <path d="M 248 48 L 236 32 M 392 48 L 404 32 M 320 34 L 320 50" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Spawn Left Symbiote Gauntlet with Red Spiked Bracer (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#dc2626" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 200 154 L 224 146 L 228 158 L 204 166 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Spawn Left Gauntlet (Smacking Bongo with Green Necroplasm Sparks!) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#dc2626" stroke-width="7" stroke-linecap="round" />
          <path d="M 178 218 L 193 227 M 174 238 L 190 241" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Spawn Right Symbiote Gauntlet with Red Spiked Bracer (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#dc2626" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M 440 154 L 416 146 L 412 158 L 436 166 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Spawn Right Gauntlet (Smacking Bongo with Green Necroplasm Sparks!) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#0f172a"
            stroke="#020617"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#dc2626" stroke-width="7" stroke-linecap="round" />
          <path d="M 462 218 L 447 227 M 466 238 L 450 241" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" />
        `,
      },

      kirby: {
        name: 'Kirby',
        head: `
          <!-- Kirby Soft Shadow -->
          <ellipse cx="320" cy="242" rx="112" ry="18" fill="rgba(0,0,0,0.14)" />

          <!-- Iconic Round Pink Puffball Body -->
          <circle
            cx="320"
            cy="168"
            r="84"
            fill="#f9a8d4"
            stroke="#0f172a"
            stroke-width="6"
          />
          <!-- Soft Top Highlight -->
          <path
            d="M 276 106 Q 304 92 336 98"
            fill="none"
            stroke="#fce7f3"
            stroke-width="6"
            stroke-linecap="round"
            opacity="0.75"
          />

          <!-- Rosy Oval Cheeks -->
          <ellipse cx="268" cy="176" rx="15" ry="8.5" fill="#fb7185" opacity="0.85" />
          <ellipse cx="372" cy="176" rx="15" ry="8.5" fill="#fb7185" opacity="0.85" />

          <!-- Iconic Tall Oval Kirby Eyes (Blue Crescent + Bright White Shine) -->
          <g class="char-eyes">
            <!-- Left Eye -->
            <ellipse cx="295" cy="148" rx="10.5" ry="23" fill="#0f172a" />
            <ellipse cx="295" cy="161" rx="7" ry="8.5" fill="#2563eb" />
            <ellipse cx="295" cy="158" rx="6.5" ry="6" fill="#0f172a" />
            <ellipse cx="295" cy="136" rx="5.5" ry="8.5" fill="#ffffff" />

            <!-- Right Eye -->
            <ellipse cx="345" cy="148" rx="10.5" ry="23" fill="#0f172a" />
            <ellipse cx="345" cy="161" rx="7" ry="8.5" fill="#2563eb" />
            <ellipse cx="345" cy="158" rx="6.5" ry="6" fill="#0f172a" />
            <ellipse cx="345" cy="136" rx="5.5" ry="8.5" fill="#ffffff" />
          </g>

          <!-- Mouth: Idle (Cute Little Kirby Smile) -->
          <g id="mouthIdle">
            <path d="M 310 180 Q 320 190 330 180" fill="none" stroke="#0f172a" stroke-width="4.2" stroke-linecap="round" />
          </g>

          <!-- Mouth: Excited ("POYO!" Wide Happy Open Mouth + Warp Star Sparkles!) -->
          <g id="mouthExcited" class="hidden">
            <ellipse cx="320" cy="187" rx="16" ry="14" fill="#9f1239" stroke="#0f172a" stroke-width="4" />
            <path d="M 308 193 Q 320 184 332 193 Q 320 201 308 193 Z" fill="#fb7185" />
            <!-- Golden Star Sparkles -->
            <path d="M 232 98 L 236 88 L 240 98 L 250 102 L 240 106 L 236 116 L 232 106 L 222 102 Z" fill="#facc15" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
            <path d="M 400 94 L 403 86 L 406 94 L 414 97 L 406 100 L 403 108 L 400 100 L 392 97 Z" fill="#facc15" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Kirby Left Cute Pink Nubby Arm (Raised) -->
          <path
            d="M 224 202 C 198 188, 182 158, 200 140 C 218 124, 244 146, 246 176 C 248 190, 240 206, 224 202 Z"
            fill="#f9a8d4"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 204 150 Q 214 144 224 152" fill="none" stroke="#fce7f3" stroke-width="4" stroke-linecap="round" />
        `,
        leftPawDown: `
          <!-- Kirby Left Pink Nubby Arm (Smacking Bongo with Star Sparks!) -->
          <path
            d="M 234 204 C 208 208, 194 232, 208 248 C 221 262, 246 254, 250 232 C 253 216, 246 202, 234 204 Z"
            fill="#f9a8d4"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 180 220 L 192 228 M 176 238 L 188 240" stroke="#facc15" stroke-width="4.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Kirby Right Cute Pink Nubby Arm (Raised) -->
          <path
            d="M 416 202 C 442 188, 458 158, 440 140 C 422 124, 396 146, 394 176 C 392 190, 400 206, 416 202 Z"
            fill="#f9a8d4"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 436 150 Q 426 144 416 152" fill="none" stroke="#fce7f3" stroke-width="4" stroke-linecap="round" />
        `,
        rightPawDown: `
          <!-- Kirby Right Pink Nubby Arm (Smacking Bongo with Star Sparks!) -->
          <path
            d="M 406 204 C 432 208, 446 232, 432 248 C 419 262, 394 254, 390 232 C 387 216, 394 202, 406 204 Z"
            fill="#f9a8d4"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 460 220 L 448 228 M 464 238 L 452 240" stroke="#facc15" stroke-width="4.5" stroke-linecap="round" />
        `,
      },

      pikachu: {
        name: 'Pikachu',
        head: `
          <!-- Pikachu Soft Shadow -->
          <ellipse cx="320" cy="242" rx="118" ry="18" fill="rgba(0,0,0,0.14)" />

          <!-- Iconic Lightning-Bolt Tail Peeking Out Behind Right Side -->
          <path
            d="M 382 224 L 406 196 L 398 186 L 434 150 L 424 142 L 466 106 L 452 156 L 436 158 L 444 172 L 414 198 L 420 208 L 390 236 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M 384 222 L 406 196 L 418 206 L 390 234 Z" fill="#92400e" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />

          <!-- Long Pointed Yellow Ears with Signature Black Tips -->
          <!-- Left Ear -->
          <path
            d="M 262 110 C 236 86, 212 52, 206 26 C 232 34, 264 62, 286 92 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path
            d="M 224 64 C 214 50, 208 36, 206 26 C 222 30, 236 40, 248 52 C 238 56, 230 60, 224 64 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="4"
            stroke-linejoin="round"
          />

          <!-- Right Ear -->
          <path
            d="M 378 110 C 404 86, 428 52, 434 26 C 408 34, 376 62, 354 92 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path
            d="M 416 64 C 426 50, 432 36, 434 26 C 418 30, 404 40, 392 52 C 402 56, 410 60, 416 64 Z"
            fill="#18181b"
            stroke="#0f172a"
            stroke-width="4"
            stroke-linejoin="round"
          />

          <!-- Bright Yellow Pikachu Head & Chubby Body -->
          <path
            d="M 226 245 C 222 192, 242 158, 260 144 C 254 102, 282 78, 320 78 C 358 78, 386 102, 380 144 C 398 158, 418 192, 414 245 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />
          <path d="M 288 94 Q 320 84 352 94" fill="none" stroke="#fef08a" stroke-width="5" stroke-linecap="round" opacity="0.8" />

          <!-- Iconic Bright Red Circular Electric Cheek Pouches -->
          <circle cx="272" cy="154" r="15" fill="#ef4444" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="368" cy="154" r="15" fill="#ef4444" stroke="#0f172a" stroke-width="3.5" />

          <!-- Cute Round Dark Eyes with Bright Sparkle Highlights -->
          <g class="char-eyes">
            <circle cx="290" cy="128" r="10.5" fill="#0f172a" />
            <circle cx="293.5" cy="124" r="3.8" fill="#ffffff" />
            <circle cx="350" cy="128" r="10.5" fill="#0f172a" />
            <circle cx="346.5" cy="124" r="3.8" fill="#ffffff" />
          </g>

          <!-- Tiny Triangle Nose -->
          <path d="M 316 138 L 324 138 L 320 143 Z" fill="#0f172a" />

          <!-- Mouth: Idle (Classic Cute Pikachu :3) -->
          <g id="mouthIdle">
            <path d="M 304 150 Q 312 159 320 150 Q 328 159 336 150" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          </g>

          <!-- Mouth: Excited ("PIKA!" Happy Open Smile + Cheek Electric Sparks!) -->
          <g id="mouthExcited" class="hidden">
            <path d="M 304 148 Q 312 155 320 148 Q 328 155 336 148" fill="none" stroke="#0f172a" stroke-width="3.8" stroke-linecap="round" />
            <path d="M 308 152 Q 320 172 332 152 Z" fill="#fb7185" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
            <!-- Crackling Electric Cheek Sparks -->
            <path d="M 252 146 L 236 140 L 244 152 L 228 154" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 388 146 L 404 140 L 396 152 L 412 154" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Pikachu Left Yellow Paw (Raised) -->
          <path
            d="M 222 202 C 196 184, 180 154, 198 138 C 216 124, 240 146, 244 176 C 246 190, 238 206, 222 202 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 200 146 L 204 154 M 210 141 L 212 150 M 220 145 L 218 154" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        `,
        leftPawDown: `
          <!-- Pikachu Left Yellow Paw (Smacking Bongo with Thunderbolt Sparks!) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 176 216 L 190 226 L 182 232 L 194 244" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        `,
        rightPawUp: `
          <!-- Pikachu Right Yellow Paw (Raised) -->
          <path
            d="M 418 202 C 444 184, 460 154, 442 138 C 424 124, 400 146, 396 176 C 394 190, 402 206, 418 202 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 440 146 L 436 154 M 430 141 L 428 150 M 420 145 L 422 154" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        `,
        rightPawDown: `
          <!-- Pikachu Right Yellow Paw (Smacking Bongo with Thunderbolt Sparks!) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#facc15"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 464 216 L 450 226 L 458 232 L 446 244" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        `,
      },

      drdoom: {
        name: 'Dr. Doom',
        head: `
          <!-- Dr. Doom Soft Shadow -->
          <ellipse cx="320" cy="242" rx="138" ry="20" fill="rgba(0,0,0,0.2)" />

          <!-- Flowing Forest-Green Latverian Cloak (Back Layer) -->
          <path
            d="M 192 245 C 194 176, 218 136, 256 126 L 384 126 C 422 136, 446 176, 448 245 Z"
            fill="#14532d"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />

          <!-- Armored Titanium Chest & Shoulder Pauldrons -->
          <path
            d="M 224 245 C 226 184, 246 150, 280 146 L 360 146 C 394 150, 414 184, 416 245 Z"
            fill="#94a3b8"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <!-- Green Tunic Over Armor -->
          <path
            d="M 262 152 L 378 152 L 368 245 L 272 245 Z"
            fill="#15803d"
            stroke="#0f172a"
            stroke-width="4.5"
            stroke-linejoin="round"
          />
          <!-- Cloak Drape Folds & Brown Leather Utility Belt -->
          <path d="M 288 156 L 284 226 M 352 156 L 356 226" stroke="#14532d" stroke-width="4" stroke-linecap="round" />
          <rect x="266" y="226" width="108" height="16" rx="3" fill="#78350f" stroke="#0f172a" stroke-width="4" />
          <rect x="308" y="224" width="24" height="20" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="3.5" />

          <!-- Iconic Twin Gold Cloak Clasps & Chain Across Chest -->
          <path d="M 268 170 Q 320 192 372 170" fill="none" stroke="#eab308" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 5" />
          <circle cx="268" cy="170" r="13" fill="#facc15" stroke="#0f172a" stroke-width="4" />
          <circle cx="268" cy="170" r="5" fill="#ca8a04" />
          <circle cx="372" cy="170" r="13" fill="#facc15" stroke="#0f172a" stroke-width="4" />
          <circle cx="372" cy="170" r="5" fill="#ca8a04" />

          <!-- Deep Emerald-Green Hood -->
          <path
            d="M 244 134 C 238 82, 272 44, 320 44 C 368 44, 402 82, 396 134 C 392 164, 376 184, 356 188 L 284 188 C 264 184, 248 164, 244 134 Z"
            fill="#15803d"
            stroke="#0f172a"
            stroke-width="6"
            stroke-linejoin="round"
          />
          <!-- Inner Hood Shadow -->
          <path
            d="M 258 130 C 254 88, 282 62, 320 62 C 358 62, 386 88, 382 130 C 378 158, 358 180, 320 180 C 282 180, 262 158, 258 130 Z"
            fill="#052e16"
            stroke="#0f172a"
            stroke-width="4"
          />

          <!-- Iconic Riveted Metallic Iron Mask -->
          <path
            d="M 272 114 C 272 86, 292 78, 320 78 C 348 78, 368 86, 368 114 L 362 154 L 340 176 L 300 176 L 278 154 Z"
            fill="#cbd5e1"
            stroke="#0f172a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <!-- Metallic Shading & Cheekbone Contour Lines -->
          <path d="M 320 78 L 320 140" stroke="#94a3b8" stroke-width="3" opacity="0.8" />
          <path d="M 276 132 L 296 144 M 364 132 L 344 144" stroke="#64748b" stroke-width="3.5" stroke-linecap="round" />
          <!-- Mask Rivets -->
          <circle cx="282" cy="100" r="2.8" fill="#475569" />
          <circle cx="358" cy="100" r="2.8" fill="#475569" />
          <circle cx="284" cy="150" r="2.8" fill="#475569" />
          <circle cx="356" cy="150" r="2.8" fill="#475569" />

          <!-- Dark Recessed Eye Slits with Intense Menacing Eyes -->
          <g class="char-eyes">
            <path d="M 282 114 L 312 121 L 308 131 L 284 127 Z" fill="#0f172a" stroke="#475569" stroke-width="2" stroke-linejoin="round" />
            <circle cx="298" cy="123" r="3.5" fill="#f8fafc" />
            <path d="M 358 114 L 328 121 L 332 131 L 356 127 Z" fill="#0f172a" stroke="#475569" stroke-width="2" stroke-linejoin="round" />
            <circle cx="342" cy="123" r="3.5" fill="#f8fafc" />
          </g>

          <!-- Mouth Grille: Idle (Classic Slotted Iron Mouthplate) -->
          <g id="mouthIdle">
            <path
              d="M 294 146 L 346 146 L 340 166 L 300 166 Z"
              fill="#64748b"
              stroke="#0f172a"
              stroke-width="3.5"
              stroke-linejoin="round"
            />
            <line x1="306" y1="147" x2="306" y2="165" stroke="#0f172a" stroke-width="3" />
            <line x1="315" y1="147" x2="315" y2="165" stroke="#0f172a" stroke-width="3" />
            <line x1="325" y1="147" x2="325" y2="165" stroke="#0f172a" stroke-width="3" />
            <line x1="334" y1="147" x2="334" y2="165" stroke="#0f172a" stroke-width="3" />
          </g>

          <!-- Mouth Grille: Excited (Mystic Emerald-Green Doom Energy Surge!) -->
          <g id="mouthExcited" class="hidden">
            <path
              d="M 294 146 L 346 146 L 340 166 L 300 166 Z"
              fill="#10b981"
              stroke="#0f172a"
              stroke-width="3.5"
              stroke-linejoin="round"
            />
            <line x1="306" y1="147" x2="306" y2="165" stroke="#052e16" stroke-width="3" />
            <line x1="315" y1="147" x2="315" y2="165" stroke="#052e16" stroke-width="3" />
            <line x1="325" y1="147" x2="325" y2="165" stroke="#052e16" stroke-width="3" />
            <line x1="334" y1="147" x2="334" y2="165" stroke="#052e16" stroke-width="3" />
            <!-- Glowing Mystic Eyes & Hood Sparks -->
            <circle cx="298" cy="123" r="4.5" fill="#4ade80" />
            <circle cx="342" cy="123" r="4.5" fill="#4ade80" />
            <path d="M 244 74 L 228 60 M 396 74 L 412 60 M 320 26 L 320 40" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" />
          </g>
        `,
        leftPawUp: `
          <!-- Dr. Doom Left Armored Steel Gauntlet (Raised) -->
          <path
            d="M 220 202 C 194 184, 178 152, 198 136 C 216 122, 240 144, 244 174 C 246 188, 238 206, 220 202 Z"
            fill="#cbd5e1"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 208 193 L 241 180 L 244 196 L 222 204 Z" fill="#15803d" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Armored Knuckle Plate -->
          <path d="M 196 150 L 218 142 L 224 154 L 202 162 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        leftPawDown: `
          <!-- Dr. Doom Left Armored Steel Gauntlet (Smacking Bongo with Mystic Green Sparks!) -->
          <path
            d="M 232 204 C 206 208, 192 232, 206 248 C 219 262, 246 254, 250 232 C 253 216, 246 202, 232 204 Z"
            fill="#cbd5e1"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 220 210 L 247 219" stroke="#15803d" stroke-width="7" stroke-linecap="round" />
          <path d="M 178 218 L 193 227 M 174 238 L 190 241" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" />
        `,
        rightPawUp: `
          <!-- Dr. Doom Right Armored Steel Gauntlet (Raised) -->
          <path
            d="M 420 202 C 446 184, 462 152, 442 136 C 424 122, 400 144, 396 174 C 394 188, 402 206, 420 202 Z"
            fill="#cbd5e1"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 432 193 L 399 180 L 396 196 L 418 204 Z" fill="#15803d" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Armored Knuckle Plate -->
          <path d="M 444 150 L 422 142 L 416 154 L 438 162 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        `,
        rightPawDown: `
          <!-- Dr. Doom Right Armored Steel Gauntlet (Smacking Bongo with Mystic Green Sparks!) -->
          <path
            d="M 408 204 C 434 208, 448 232, 434 248 C 421 262, 394 254, 390 232 C 387 216, 394 202, 408 204 Z"
            fill="#cbd5e1"
            stroke="#0f172a"
            stroke-width="5.5"
            stroke-linejoin="round"
          />
          <path d="M 420 210 L 393 219" stroke="#15803d" stroke-width="7" stroke-linecap="round" />
          <path d="M 462 218 L 447 227 M 466 238 L 450 241" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" />
        `,
      },
    };
