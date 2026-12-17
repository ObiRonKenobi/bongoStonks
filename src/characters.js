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
    };
