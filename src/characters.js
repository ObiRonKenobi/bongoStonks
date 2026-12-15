// Character artwork from bongo_character_asset_pack.html (Penguin, Alligator, Bear).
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
    };

