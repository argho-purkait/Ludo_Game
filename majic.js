const backgroundMusic = document.getElementById("background-music");

if (!backgroundMusic) {
    throw new Error("Special Dice: the background audio element was not found.");
}

document.body.innerHTML = `
<style>

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    min-height: 100svh;
    padding: clamp(12px, 3vw, 24px);
    overflow-x: hidden;
    overflow-y: auto;
    font-family: "Trebuchet MS", Arial, sans-serif;
    background:
        radial-gradient(circle at 12% 18%, rgba(255, 255, 255, .7) 0 2px, transparent 3px),
        radial-gradient(circle at 84% 78%, rgba(255, 255, 255, .55) 0 3px, transparent 4px),
        linear-gradient(135deg, #fde8ef 0%, #f4e7ff 55%, #e1f3ff 100%);
    color: #4f3153;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
}

.box {
    position: relative;
    flex: 0 0 auto;
    width: min(100%, 520px);
    margin-block: auto;
    padding: clamp(20px, 4vh, 34px) 28px 24px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, .75);
    border-radius: 32px;
    background: rgba(255, 255, 255, .84);
    box-shadow: 0 24px 70px rgba(104, 62, 126, .18), inset 0 1px 0 white;
    backdrop-filter: blur(12px);
    animation: card-in .7s ease both;
}

.box > * {
    position: relative;
    z-index: 1;
}

.box::before {
    position: absolute;
    z-index: 0;
    color: #ff9bb9;
    opacity: .7;
    pointer-events: none;
    content: "♡";
    top: 18px;
    left: 22px;
    font-size: 30px;
    transform: rotate(-18deg);
}

h1 {
    margin: 8px 0 10px;
    color: #78385f;
    font-size: clamp(24px, 6vw, 32px);
    line-height: 1.25;
}

.eyebrow {
    margin: 0;
    color: #8f547a;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 3px;
    text-transform: uppercase;
}

.subtitle {
    margin: 0;
    color: #765d7c;
    font-size: 15px;
}

.hint {
    margin: -4px 0 0;
    color: #8c6b92;
    font-size: 13px;
}

.play-area {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin: 8px auto 12px;
}

.thrower {
    flex: 0 0 auto;
    width: 82px;
    height: 104px;
    overflow: visible;
}

.couple-dance {
    display: block;
    width: 88px;
    height: 110px;
    flex: 0 0 auto;
    margin-left: 8px;
    overflow: visible;
}

.dance-boy {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: dance-left 1s ease-in-out infinite alternate;
}

.dance-girl {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: dance-right 1s ease-in-out infinite alternate;
}

.dance-heart {
    transform-box: fill-box;
    transform-origin: center;
    animation: heart-twinkle 1s ease-in-out infinite;
}

.throw-arm {
    transform-box: view-box;
    transform-origin: 51px 54px;
}

.dice-face {
    display: grid;
    width: 66%;
    height: 66%;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    place-items: center;
}

.pip {
    width: clamp(9px, 3.5vw, 18px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 28%, #ba6f9c, #71365f 78%);
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, .35), 0 1px 2px rgba(72, 31, 65, .18);
    opacity: 0;
    transition: opacity .16s ease;
}

.mini-pips circle {
    fill: #8b4776;
    opacity: 0;
    transition: opacity .16s ease;
}

:is(.dice, .mini-die)[data-value="1"] :is(.pip, .mini-pips circle):nth-child(5),
:is(.dice, .mini-die)[data-value="2"] :is(.pip, .mini-pips circle):nth-child(1),
:is(.dice, .mini-die)[data-value="2"] :is(.pip, .mini-pips circle):nth-child(9),
:is(.dice, .mini-die)[data-value="3"] :is(.pip, .mini-pips circle):nth-child(1),
:is(.dice, .mini-die)[data-value="3"] :is(.pip, .mini-pips circle):nth-child(5),
:is(.dice, .mini-die)[data-value="3"] :is(.pip, .mini-pips circle):nth-child(9),
:is(.dice, .mini-die)[data-value="4"] :is(.pip, .mini-pips circle):nth-child(1),
:is(.dice, .mini-die)[data-value="4"] :is(.pip, .mini-pips circle):nth-child(3),
:is(.dice, .mini-die)[data-value="4"] :is(.pip, .mini-pips circle):nth-child(7),
:is(.dice, .mini-die)[data-value="4"] :is(.pip, .mini-pips circle):nth-child(9),
:is(.dice, .mini-die)[data-value="5"] :is(.pip, .mini-pips circle):nth-child(1),
:is(.dice, .mini-die)[data-value="5"] :is(.pip, .mini-pips circle):nth-child(3),
:is(.dice, .mini-die)[data-value="5"] :is(.pip, .mini-pips circle):nth-child(5),
:is(.dice, .mini-die)[data-value="5"] :is(.pip, .mini-pips circle):nth-child(7),
:is(.dice, .mini-die)[data-value="5"] :is(.pip, .mini-pips circle):nth-child(9),
:is(.dice, .mini-die)[data-value="6"] :is(.pip, .mini-pips circle):nth-child(1),
:is(.dice, .mini-die)[data-value="6"] :is(.pip, .mini-pips circle):nth-child(3),
:is(.dice, .mini-die)[data-value="6"] :is(.pip, .mini-pips circle):nth-child(4),
:is(.dice, .mini-die)[data-value="6"] :is(.pip, .mini-pips circle):nth-child(6),
:is(.dice, .mini-die)[data-value="6"] :is(.pip, .mini-pips circle):nth-child(7),
:is(.dice, .mini-die)[data-value="6"] :is(.pip, .mini-pips circle):nth-child(9) {
    opacity: 1;
}

.dice {
    display: grid;
    width: 154px;
    height: 154px;
    flex: 0 0 auto;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, .8);
    border-radius: 34px;
    background: linear-gradient(145deg, #fff 5%, #fff5fa 100%);
    box-shadow: 0 14px 30px rgba(119, 72, 143, .17), inset 0 -5px 0 rgba(231, 205, 239, .5);
    cursor: pointer;
    transition: transform .2s ease, box-shadow .2s ease;
    user-select: none;
}

.dice:hover {
    box-shadow: 0 18px 34px rgba(119, 72, 143, .23), inset 0 -5px 0 rgba(231, 205, 239, .5);
}

.box.is-rolling .throw-arm {
    animation: toss-arm .85s ease-in-out;
}

.box.is-rolling .mini-die {
    animation: toss-die .85s linear;
}

.box.is-rolling .dice {
    animation: dice-roll 1s linear;
}

@keyframes toss-arm {
    0%, 100% { transform: rotate(0); }
    42% { transform: rotate(-28deg); }
    72% { transform: rotate(18deg); }
}

@keyframes toss-die {
    0% { transform: translate(0, 0) rotate(0); }
    100% { transform: translate(12px, -8px) rotate(360deg); }
}

@keyframes dice-roll {
    from { transform: rotate(0); }
    to { transform: rotate(2880deg); }
}

@keyframes dance-left {
    from { transform: rotate(-5deg) translateY(0); }
    to { transform: rotate(5deg) translateY(-2px); }
}

@keyframes dance-right {
    from { transform: rotate(5deg) translateY(-2px); }
    to { transform: rotate(-5deg) translateY(0); }
}

@keyframes heart-twinkle {
    0%, 100% { opacity: .65; transform: scale(.9); }
    50% { opacity: 1; transform: scale(1.15); }
}

button {
    padding: 15px 32px;
    border: none;
    border-radius: 999px;
    background: linear-gradient(100deg, #e65d88, #9660c8);
    box-shadow: 0 8px 18px rgba(155, 74, 144, .27), inset 0 1px 0 rgba(255, 255, 255, .35);
    color: white;
    font: inherit;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    transition: transform .2s ease, box-shadow .2s ease, opacity .2s ease;
}

button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 11px 22px rgba(155, 74, 144, .34), inset 0 1px 0 rgba(255, 255, 255, .35);
}

button:active:not(:disabled) {
    transform: translateY(0);
}

button:disabled {
    cursor: wait;
    opacity: .75;
}

#love-switch {
    margin-top: 12px;
    background: linear-gradient(100deg, #f36f9a, #d84f85);
}

#love-switch:disabled {
    cursor: default;
    opacity: 1;
}

.love-message {
    margin: 9px 0 0;
    color: #b63c70;
    font-size: 15px;
    font-weight: bold;
}

.love-message:empty {
    display: none;
}

.love-heart {
    position: fixed;
    z-index: 2;
    bottom: -48px;
    left: var(--heart-left);
    pointer-events: none;
    animation: heart-float var(--heart-duration) ease-in forwards;
}

@keyframes heart-float {
    from { transform: translate(0, 0) scale(.55) rotate(-12deg); opacity: 0; }
    12% { opacity: 1; }
    to { transform: translate(var(--heart-drift), -115vh) scale(1.2) rotate(18deg); opacity: 0; }
}

.result-panel {
    position: relative;
    isolation: isolate;
    margin: 12px 0 14px;
    padding: 14px 42px 14px 18px;
    overflow: hidden;
    border: 1px solid rgba(220, 215, 255, .55);
    border-radius: 20px;
    background:
        radial-gradient(ellipse at 14% 110%, rgba(93, 76, 158, .3), transparent 48%),
        radial-gradient(ellipse at 88% 4%, rgba(50, 93, 151, .22), transparent 42%),
        linear-gradient(145deg, #050914 0%, #0b1530 48%, #17142e 76%, #241531 100%);
    box-shadow: 0 12px 28px rgba(30, 24, 73, .3), inset 0 1px 0 rgba(255, 255, 255, .15);
    transition: border-color .25s ease, box-shadow .25s ease;
}

.result-panel::before {
    position: absolute;
    z-index: 0;
    inset: 0;
    background:
        radial-gradient(ellipse at 52% 50%, rgba(177, 164, 221, .11), transparent 60%),
        linear-gradient(112deg, transparent 26%, rgba(134, 154, 209, .025) 43%, rgba(218, 198, 255, .09) 52%, rgba(134, 154, 209, .025) 61%, transparent 78%),
        radial-gradient(circle at 18% 70%, rgba(142, 128, 214, .13), transparent 30%);
    content: "";
    pointer-events: none;
}

.result-stars {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
}

.result-star {
    position: absolute;
    color: #fff3bd;
    font-size: 10px;
    line-height: 1;
    text-shadow: 0 0 7px rgba(255, 241, 174, .9);
    animation: star-twinkle 2.2s ease-in-out infinite;
}

.star-one { top: 16%; left: 12%; }
.star-two { top: 25%; left: 38%; font-size: 8px; animation-delay: .6s; animation-duration: 2.8s; }
.star-three { top: 68%; left: 18%; font-size: 12px; animation-delay: 1.1s; animation-duration: 3.1s; }
.star-four { top: 72%; left: 54%; font-size: 8px; animation-delay: .3s; animation-duration: 2.5s; }
.star-five { top: 48%; left: 83%; font-size: 12px; animation-delay: .9s; animation-duration: 3s; }
.star-six { top: 19%; left: 70%; font-size: 8px; animation-delay: 1.4s; animation-duration: 2.6s; }
.star-seven { top: 44%; left: 27%; font-size: 7px; animation-delay: .2s; animation-duration: 3.3s; }
.star-eight { top: 12%; left: 26%; font-size: 7px; animation-delay: .8s; animation-duration: 2.7s; }
.star-nine { top: 82%; left: 10%; font-size: 8px; animation-delay: 1.7s; animation-duration: 3.2s; }
.star-ten { top: 83%; left: 38%; font-size: 6px; animation-delay: .4s; animation-duration: 2.4s; }
.star-eleven { top: 11%; left: 53%; font-size: 8px; animation-delay: 1.2s; animation-duration: 3s; }
.star-twelve { top: 34%; left: 61%; font-size: 6px; animation-delay: .5s; animation-duration: 2.5s; }
.star-thirteen { top: 62%; left: 72%; font-size: 8px; animation-delay: 1.9s; animation-duration: 3.4s; }
.star-fourteen { top: 79%; left: 88%; font-size: 7px; animation-delay: .7s; animation-duration: 2.8s; }
.star-fifteen { top: 57%; left: 46%; font-size: 6px; animation-delay: 1.5s; animation-duration: 3.1s; }
.star-sixteen { top: 31%; left: 8%; font-size: 7px; animation-delay: 1s; animation-duration: 2.6s; }
.star-seventeen { top: 38%; left: 94%; font-size: 6px; animation-delay: .2s; animation-duration: 3.3s; }
.star-eighteen { top: 88%; left: 66%; font-size: 8px; animation-delay: 1.3s; animation-duration: 2.9s; }
.star-nineteen { top: 10%; left: 90%; font-size: 6px; animation-delay: .9s; animation-duration: 3.5s; }
.star-twenty { top: 53%; left: 4%; font-size: 8px; animation-delay: 1.6s; animation-duration: 2.7s; }

.result-heart {
    position: absolute;
    z-index: 3;
    top: 8px;
    right: 4px;
    width: 38px;
    height: 38px;
    pointer-events: none;
    filter: drop-shadow(0 0 8px rgba(255, 133, 190, .7));
}

#result {
    position: relative;
    z-index: 1;
    display: grid;
    min-height: 52px;
    margin: 0;
    padding: 4px 18px 4px 0;
    place-items: center;
    color: #ffd6eb;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 18px;
    font-weight: bold;
    font-style: italic;
    line-height: 1.5;
    text-shadow: 0 0 8px rgba(255, 178, 224, .38), 0 1px 14px rgba(170, 157, 255, .32);
}

.box.is-rolling .result-panel {
    border-color: rgba(255, 224, 248, .85);
    box-shadow: 0 0 24px rgba(206, 139, 255, .3), inset 0 1px 0 rgba(255, 255, 255, .2);
}

.box.is-rolling #result {
    animation: result-wait .65s ease-in-out infinite alternate;
}

.result-pop {
    animation: result-reveal .45s cubic-bezier(.2, .8, .2, 1) both;
}

@keyframes result-wait {
    from { opacity: .58; transform: scale(.98); }
    to { opacity: 1; transform: scale(1); }
}

@keyframes star-twinkle {
    0%, 100% { opacity: .2; transform: scale(.65); }
    50% { opacity: 1; transform: scale(1.2); }
}

@keyframes result-reveal {
    from { opacity: 0; transform: translateY(8px) scale(.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}

.footer {
    margin: 18px 0 0;
    color: #98799b;
    font-size: 12px;
}

@keyframes card-in {
    from { opacity: 0; transform: translateY(12px) scale(.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}

@media (max-width: 420px) {
    .box { padding: 20px 18px 18px; border-radius: 24px; }
    h1 { font-size: 24px; }
    .subtitle { font-size: 14px; }
    .play-area { gap: 3px; margin: 6px auto 10px; }
    .thrower { width: 56px; height: 82px; }
    .couple-dance { width: 48px; height: 76px; margin-left: 4px; }
    .dice { width: 104px; height: 104px; border-radius: 25px; }
    button { padding: 13px 25px; font-size: 14px; }
    .result-panel { padding: 12px 38px 12px 14px; }
    #result { font-size: 15px; }
}

@media (max-height: 740px) {
    body { padding-top: 10px; padding-bottom: 10px; }
    .box { padding-top: 16px; padding-bottom: 14px; }
    h1 { margin: 5px 0 7px; }
    .eyebrow { font-size: 10px; }
    .subtitle { font-size: 13px; }
    .hint { margin-top: 2px; font-size: 11px; }
    .play-area { gap: 6px; margin: 4px auto 8px; }
    .thrower { width: 52px; height: 70px; }
    .couple-dance { width: 44px; height: 70px; }
    .dice { width: 88px; height: 88px; border-radius: 22px; }
    button { padding: 11px 22px; font-size: 13px; }
    .result-panel { margin: 8px 0 10px; padding: 10px 38px 10px 12px; }
    #result { min-height: 42px; font-size: 14px; }
    .footer { margin-top: 8px; }
}

@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
        transition-duration: .01ms !important;
    }
}

</style>

<div class="box">

    <p class="eyebrow">A little surprise for you</p>
    <h1>❤️ Ludo Game Specially Made For You ❤️</h1>

    <p class="subtitle">Roll the dice and see what your heart has to say!</p>

    <p class="hint">✨ Tap the dice and watch your surprise roll! ✨</p>

    <div class="play-area">
        <svg class="thrower" viewBox="0 0 100 112" aria-hidden="true">
            <ellipse cx="42" cy="106" rx="27" ry="4" fill="#d9bddf"/>
            <path d="M20 101 24 63Q27 48 40 47Q54 47 59 63L64 101Z" fill="#e875a1" stroke="#fff" stroke-width="3"/>
            <path d="M26 59 13 74" fill="none" stroke="#f4bd9f" stroke-width="8" stroke-linecap="round"/>
            <circle cx="40" cy="28" r="17" fill="#f4bd9f"/>
            <path d="M23 29Q20 9 39 8Q57 8 58 26L51 22 46 16 38 22 29 20Z" fill="#59354f"/>
            <circle cx="34" cy="29" r="1.7" fill="#513447"/>
            <circle cx="46" cy="29" r="1.7" fill="#513447"/>
            <path d="M36 36Q40 40 45 35" fill="none" stroke="#a94d64" stroke-width="2" stroke-linecap="round"/>
            <g class="throw-arm">
                <path d="M53 56Q64 53 69 43L77 27" fill="none" stroke="#f4bd9f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="78" cy="25" r="5" fill="#f4bd9f"/>
                <g class="mini-die" data-value="1">
                    <rect x="73" y="5" width="19" height="19" rx="5" fill="#fff" stroke="#b65d91" stroke-width="2"/>
                    <g class="mini-pips">
                        <circle cx="78" cy="10" r="1.1"/><circle cx="83" cy="10" r="1.1"/><circle cx="88" cy="10" r="1.1"/>
                        <circle cx="78" cy="14.5" r="1.1"/><circle cx="83" cy="14.5" r="1.1"/><circle cx="88" cy="14.5" r="1.1"/>
                        <circle cx="78" cy="19" r="1.1"/><circle cx="83" cy="19" r="1.1"/><circle cx="88" cy="19" r="1.1"/>
                    </g>
                </g>
            </g>
        </svg>
        <div class="dice" id="dice" data-value="1" role="button" tabindex="0" aria-label="Dice showing 1 dot. Activate to roll.">
            <div class="dice-face" aria-hidden="true">
                <span class="pip"></span><span class="pip"></span><span class="pip"></span>
                <span class="pip"></span><span class="pip"></span><span class="pip"></span>
                <span class="pip"></span><span class="pip"></span><span class="pip"></span>
            </div>
        </div>
        <svg class="couple-dance" viewBox="24 4 72 88" role="img" aria-label="A boy and girl holding hands and dancing">
            <ellipse cx="60" cy="88" rx="29" ry="4" fill="#e8d8ec"/>
            <g class="dance-boy">
                <path d="M36 58 33 77M46 58 49 76" fill="none" stroke="#f4bd9f" stroke-width="5" stroke-linecap="round"/>
                <path d="M29 77 36 77M46 76 52 77" fill="none" stroke="#59354f" stroke-width="4" stroke-linecap="round"/>
                <path d="M47 42Q54 45 60 43M35 42 28 34" fill="none" stroke="#f4bd9f" stroke-width="5" stroke-linecap="round"/>
                <path d="M33 39Q41 35 49 40L51 60H31Z" fill="#6b91e8" stroke="#fff" stroke-width="1.5"/>
                <circle cx="41" cy="22" r="10" fill="#f4bd9f"/>
                <path d="M31 22Q30 11 41 11Q51 12 51 22L46 19Q40 22 35 17L31 25Z" fill="#59354f"/>
                <circle cx="38" cy="23" r="1" fill="#513447"/>
                <circle cx="45" cy="23" r="1" fill="#513447"/>
                <path d="M39 28Q42 30 45 28" fill="none" stroke="#a94d64" stroke-width="1.3" stroke-linecap="round"/>
            </g>
            <g class="dance-girl">
                <path d="M73 42Q66 45 60 43M87 42Q93 35 91 30" fill="none" stroke="#f4bd9f" stroke-width="5" stroke-linecap="round"/>
                <path d="M72 39Q80 35 88 39L94 62Q80 67 66 62Z" fill="#e875a1" stroke="#fff" stroke-width="1.5"/>
                <path d="M70 22Q69 10 81 10Q94 11 93 24L92 43Q88 43 87 29Q81 25 74 28L73 43Q69 41 70 22Z" fill="#59354f"/>
                <circle cx="81" cy="22" r="9" fill="#f4bd9f"/>
                <path d="M72 19Q76 10 84 14L90 20Q83 19 78 17Z" fill="#59354f"/>
                <circle cx="78" cy="23" r="1" fill="#513447"/>
                <circle cx="84" cy="23" r="1" fill="#513447"/>
                <path d="M78 28Q81 30 84 28" fill="none" stroke="#a94d64" stroke-width="1.3" stroke-linecap="round"/>
                <path d="M74 63 72 77M85 63 88 76" fill="none" stroke="#f4bd9f" stroke-width="5" stroke-linecap="round"/>
                <path d="M69 77 75 77M85 76 91 77" fill="none" stroke="#59354f" stroke-width="4" stroke-linecap="round"/>
            </g>
            <circle cx="60" cy="43" r="3" fill="#f4bd9f"/>
            <path class="dance-heart" d="M60 19C55 16 53 21 60 26C67 21 65 16 60 19Z" fill="#e65d88"/>
        </svg>
    </div>

    <section class="result-panel" aria-label="Dice result">
        <div class="result-stars" aria-hidden="true">
            <span class="result-star star-one">✦</span>
            <span class="result-star star-two">✧</span>
            <span class="result-star star-three">✦</span>
            <span class="result-star star-four">✧</span>
            <span class="result-star star-five">✦</span>
            <span class="result-star star-six">✧</span>
            <span class="result-star star-seven">·</span>
            <span class="result-star star-eight">✧</span>
            <span class="result-star star-nine">✦</span>
            <span class="result-star star-ten">·</span>
            <span class="result-star star-eleven">✦</span>
            <span class="result-star star-twelve">·</span>
            <span class="result-star star-thirteen">✧</span>
            <span class="result-star star-fourteen">✦</span>
            <span class="result-star star-fifteen">·</span>
            <span class="result-star star-sixteen">✦</span>
            <span class="result-star star-seventeen">·</span>
            <span class="result-star star-eighteen">✧</span>
            <span class="result-star star-nineteen">·</span>
            <span class="result-star star-twenty">✦</span>
        </div>
        <svg class="result-heart" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
                <linearGradient id="heart-gradient" x1="10%" y1="8%" x2="90%" y2="95%">
                    <stop offset="0%" stop-color="#fff0fa"/>
                    <stop offset="38%" stop-color="#ff8bc1"/>
                    <stop offset="100%" stop-color="#c62f79"/>
                </linearGradient>
            </defs>
            <path d="M32 56S7 41 7 24C7 10 24 6 32 20C40 6 57 10 57 24C57 41 32 56 32 56Z" fill="url(#heart-gradient)" stroke="#ffd8ef" stroke-width="2"/>
            <path d="M16 23C17 16 24 14 28 20" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3" opacity=".8"/>
            <path d="M49 10 50.5 14.5 55 16 50.5 17.5 49 22 47.5 17.5 43 16 47.5 14.5Z" fill="#fff3bd"/>
        </svg>
        <h2 id="result" aria-live="polite">Your surprise is waiting! 😍</h2>
    </section>

    <button id="roll" type="button">TAP TO ROLL ❤️</button>
    <button id="love-switch" type="button" aria-pressed="false">I LOVE IT ❤️</button>
    <p id="love-message" class="love-message" aria-live="polite"></p>
    <p class="footer">Made with lots of love 💌</p>

</div>
`;

document.body.appendChild(backgroundMusic);

const compliments = {
    1: "Sabdhan! Tomar hasite manush crush khete pare! 😂❤️",
    2: "Chal chand ko uski okat dikhata hu, usko bta du ki asli chand to yeha main hain !😜💘",
    3: "Tumi eto sundori naki? Tahole ayna tomake dekhe hase, naki kade?! 🤣🤣",
    4: "Tomar hasir jonno alada kore tax bosano uchit! 🤣",
    5: "Eto sundar howar permission ke diyeche tomake? Police dakbo naki? 😜❤️",
    6: "বুঝতে পারছি না আপনাকে দেখলে আমার হার্ট auto connect হয় কেনো।। আপনার wifi কি সবসময় on থাকে।।🫣😘!"
};

const dice = document.getElementById("dice");
const miniDie = document.querySelector(".mini-die");
const result = document.getElementById("result");
const button = document.getElementById("roll");
const loveButton = document.getElementById("love-switch");
const loveMessage = document.getElementById("love-message");
const box = document.querySelector(".box");

if (!dice || !miniDie || !result || !button || !loveButton || !loveMessage || !box || !backgroundMusic) {
    throw new Error("Special Dice: required page elements were not found.");
}

let gameEnded = false;
let musicStarted = false;
let rollTimer;
let loveHeartInterval;
let remainingNumbers = [];
let lastNumber = Number(dice.dataset.value);

function getNextNumber() {
    if (remainingNumbers.length === 0) {
        remainingNumbers = [1, 2, 3, 4, 5, 6];

        for (let index = remainingNumbers.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [remainingNumbers[index], remainingNumbers[swapIndex]] =
                [remainingNumbers[swapIndex], remainingNumbers[index]];
        }

        if (remainingNumbers[remainingNumbers.length - 1] === lastNumber) {
            const swapIndex = Math.floor(Math.random() * (remainingNumbers.length - 1));
            const lastIndex = remainingNumbers.length - 1;
            [remainingNumbers[lastIndex], remainingNumbers[swapIndex]] =
                [remainingNumbers[swapIndex], remainingNumbers[lastIndex]];
        }
    }

    lastNumber = remainingNumbers.pop();
    return lastNumber;
}

function endGame() {
    gameEnded = true;
    clearTimeout(rollTimer);
    box.classList.remove("is-rolling");
    button.disabled = true;
    button.textContent = "GAME OVER";
    result.textContent = "The song is over. Game over! ❤️";
}

function revealResult(message) {
    result.textContent = message;
    result.classList.remove("result-pop");
    requestAnimationFrame(function () {
        result.classList.add("result-pop");
    });
}

backgroundMusic.addEventListener("ended", endGame);
backgroundMusic.addEventListener("error", function () {
    console.error("Special Dice: could not load dice.mp3.");
});

function removeLoveHeart(event) {
    event.currentTarget.remove();
}

function createLoveHeart(container, animationDelay) {
    const heart = document.createElement("span");
    heart.className = "love-heart";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = ["❤️", "💖", "💕", "💗"][Math.floor(Math.random() * 4)];
    heart.style.setProperty("--heart-left", (5 + Math.random() * 90) + "vw");
    heart.style.setProperty("--heart-drift", (Math.random() * 120 - 60) + "px");
    heart.style.setProperty("--heart-duration", (2.5 + Math.random() * 1.5) + "s");
    heart.style.fontSize = (18 + Math.random() * 18) + "px";
    heart.style.animationDelay = animationDelay;
    heart.addEventListener("animationend", removeLoveHeart);
    container.appendChild(heart);
}

loveButton.addEventListener("click", function () {
    loveButton.setAttribute("aria-pressed", "true");
    loveButton.textContent = "YOU LOVED IT! ❤️";
    loveMessage.textContent = "Yay! You liked the game! 💖";
    const hearts = document.createDocumentFragment();

    if (!loveHeartInterval) {
        let streamTicks = 0;
        loveHeartInterval = setInterval(function () {
            for (let index = 0; index < 3; index++) {
                createLoveHeart(document.body, (index * 0.05) + "s");
            }

            streamTicks++;
            if (streamTicks % 15 === 0) {
                for (let index = 0; index < 12; index++) {
                    createLoveHeart(document.body, (index * 0.045) + "s");
                }
            }
        }, 160);
    }

    for (let index = 0; index < 50; index++) {
        createLoveHeart(hearts, (index * 0.045) + "s");
    }

    document.body.appendChild(hearts);
});

button.addEventListener("click", function () {
    if (gameEnded) {
        return;
    }

    button.disabled = true;
    box.classList.add("is-rolling");

    if (!musicStarted) {
        musicStarted = true;
        const playRequest = backgroundMusic.play();
        if (playRequest && typeof playRequest.catch === "function") {
            playRequest.catch(function (error) {
                musicStarted = false;
                console.error("Special Dice: could not start dice.mp3.", error);
            });
        }
    }

    result.textContent = "Rolling... ❤️";

    rollTimer = setTimeout(function () {
        if (gameEnded) {
            return;
        }

        const number = getNextNumber();

        dice.dataset.value = String(number);
        miniDie.dataset.value = String(number);
        dice.setAttribute("aria-label", "Dice showing " + number + " dots. Activate to roll again.");
        box.classList.remove("is-rolling");

        revealResult(compliments[number]);

        button.disabled = false;

    }, 1000);

});

dice.addEventListener("click", function () {
    button.click();
});

dice.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        button.click();
    }
});