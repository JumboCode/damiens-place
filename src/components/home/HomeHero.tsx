/**
 * HomeHero.tsx
 *
 * Styling for the homepage 
 *
 * Author: Abby, Jeremiah
 * Date Created: 12/4/26
 */

// TODO: add imports
import Link from "next/link";

/**
 * HomeHero
 *
 * Displays the styling for the homepage
 *
 * 
 * @returns JSX with homepage elements 
 * 
 */
export default function HomeHero() {
    return (
        <section className="relative overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-12 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[#FCF1F3] lg:left-10 lg:top-24 lg:h-[650px] lg:w-[650px] lg:translate-x-0"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[420px] h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-[#F8E6E9] lg:left-auto lg:-right-20 lg:-top-20 lg:h-[600px] lg:w-[600px] lg:translate-x-0"
            />

            <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
                <svg
                    width="683"
                    height="902"
                    viewBox="0 0 683 902"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    className="mx-auto h-auto w-full max-w-[280px] -translate-x-6 lg:mx-0 lg:max-w-[900px] lg:max-h-[100vh] lg:justify-self-start lg:-translate-x-12"
                    aria-hidden="true"
                >
                    <path
                        d="M497.956 521.291C487.394 452.464 471.552 398.126 487.394 358.279C501.477 322.054 527.882 343.789 536.683 372.769C529.642 316.62 536.683 274.962 563.088 284.018C593.013 294.885 582.683 308.817 591.485 316.062C614.369 259.914 637.021 305.753 642.302 329.299C651.103 358.279 608.856 407.183 612.376 423.484C644.062 380.014 677.508 385.448 677.508 410.805C673.987 445.219 642.534 489.942 628.451 533.412L497.956 521.291Z"
                        fill="#C75173"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M534.922 528.536C538.443 515.253 541.377 501.971 543.724 488.689M543.724 488.689L550.765 448.841M543.724 488.689C584.211 481.444 617.889 464.584 640.773 435.604M550.765 448.841C554.286 429.521 557.219 411.409 559.567 394.504C563.087 364.316 563.613 361.041 562.439 340.514M550.765 448.841C527.881 423.484 509.63 412.964 509.63 387.606M550.765 448.841C584.211 418.05 598.525 383.078 609.087 352.287"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="white"
                    />
                    <path
                        d="M242.711 514.046L223.348 408.994L249.752 372.769H314.884L337.768 410.805V519.48L242.711 514.046Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M249.752 372.769V347.412H314.883V372.769H249.752Z"
                        fill="#C75173"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M244.472 347.412H320.165M228.629 425.295H337.768M235.67 492.311H343.049"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M283.199 437.974C274.397 450.652 267.356 457.897 270.877 466.954C274.397 477.821 288.48 479.632 295.521 470.576C302.562 459.709 295.521 452.464 283.199 437.974Z"
                        fill="#C75173"
                    />
                    <path
                        d="M205.745 543.026L137.093 309.375C130.052 276.773 138.853 240.548 158.217 235.114C182.861 226.058 205.745 260.472 214.546 298.508L256.794 532.158L205.745 543.026Z"
                        fill="#C75173"
                        fillOpacity="0.2"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M149.415 294.885L186.381 276.773M159.977 338.355L198.703 320.243M172.299 383.636L211.026 365.524M186.381 430.729L223.348 412.616M198.703 477.821L233.91 459.709"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M351.202 518.922V462.773C323.918 425.295 344.809 392.693 376.494 392.693C385.296 369.146 413.461 367.335 431.064 385.448C460.989 374.58 489.154 398.126 482.113 425.295C503.237 448.841 485.634 477.821 460.989 483.255L445.146 543.026L351.202 518.922Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M402.899 526.725L394.978 425.295M399.379 483.255L371.214 454.275M401.139 472.387L438.105 432.54M372.973 409.899C362.412 420.767 362.412 431.634 372.974 435.257M413.461 398.126C429.304 390.881 443.386 401.749 443.386 414.428"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M478.592 452.464L471.551 428.918M468.03 452.464H478.592L486.746 448.283"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M138.205 490.848L189.254 720.876C333.599 743.818 479.118 743.818 625.811 720.876L678.62 490.848H138.205Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M152.287 545.185C321.277 562.09 491.44 562.09 662.777 545.185M166.37 604.956C328.318 625.483 489.093 625.483 648.695 604.956M180.452 664.727C331.839 686.462 483.225 686.462 634.612 664.727M212.138 498.092L247.344 729.932M289.591 505.337L308.955 735.365M367.045 508.96L372.326 737.177M444.499 508.96L437.457 737.177M521.952 505.337L500.829 734.46M599.406 499.904L564.2 728.12"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <use xlinkHref="#stroke0_99_136" fill="#C75173" />
                    <mask id="stroke1_99_136" fill="white">
                        <use xlinkHref="#stroke0_99_136" />
                    </mask>
                    <path
                        d="M407.532 598.979C387.817 569.818 347.154 572.353 347.154 600.247C347.154 628.14 379.191 652.229 407.532 671.247C435.873 652.229 467.911 628.14 467.911 600.247C467.911 572.353 427.248 569.818 407.532 598.979Z"
                        strokeWidth="3"
                        stroke="#25292B"
                        mask="url(#stroke1_99_136)"
                    />
                    <path
                        d="M134.684 470.924C315.409 490.244 497.895 490.244 682.141 470.924L678.62 501.715C496.721 522.242 317.17 522.242 139.965 501.715L134.684 470.924Z"
                        fill="#C75173"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M175.172 479.98C205.097 373.116 273.749 193.803 395.21 191.992C518.432 190.181 608.208 365.871 643.414 479.98"
                        strokeWidth="7.6"
                        strokeLinecap="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M175.172 479.98C205.097 373.116 273.749 193.803 395.21 191.992C518.432 190.181 608.208 365.871 643.414 479.98"
                        strokeWidth="4"
                        strokeLinecap="round"
                        stroke="white"
                    />
                    <path
                        d="M340.64 23.5462L331.839 99.6185C312.475 123.165 293.112 141.277 289.591 166.635V211.916C289.591 228.217 307.195 233.651 315.996 219.161L330.079 190.181L333.599 233.651L456.821 239.084C479.705 210.104 488.506 188.37 477.945 164.823L453.3 114.108L460.341 23.5462"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M333.599 193.803V233.651C333.599 255.386 361.764 257.197 367.045 237.273L368.806 193.803C368.806 172.068 337.12 172.068 333.599 193.803Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M368.695 193.594V241.196C368.695 260.589 400.83 260.589 400.83 239.433V193.594C400.83 172.438 370.48 172.438 368.695 193.594Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M400.491 193.803V239.084C400.491 260.819 432.177 259.008 432.177 239.084V193.803C432.177 173.88 402.251 172.068 400.491 193.803Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M432.177 202.859V235.462C432.177 257.197 460.341 255.386 462.102 237.273L463.862 204.671C463.862 182.936 435.697 182.936 432.177 202.859Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M323.037 0H469.143L465.622 70.6386C418.094 85.1285 370.565 79.6948 328.318 67.0161L323.037 0Z"
                        fill="#C75173"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M339.761 52.5261C382.008 64.6011 419.855 63.9973 465.623 54.3373"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M88.9165 760.723L143.486 729.932C169.891 715.442 194.535 729.932 213.899 740.799L252.625 746.233C273.749 749.855 273.749 771.59 252.625 773.402L224.46 769.779C257.906 787.892 301.914 764.345 340.641 751.667L382.888 738.988C402.252 733.554 411.053 751.667 395.21 762.534L375.847 775.213C391.69 769.779 398.731 786.08 382.888 796.948L365.285 807.815C375.847 807.815 375.847 820.494 363.525 827.739L330.079 845.851C300.154 860.341 268.468 858.53 238.543 849.474L191.014 834.984L155.808 845.851L88.9165 760.723Z"
                        fill="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M375.847 775.213L331.839 796.948M365.285 807.815L335.36 822.305M201.576 780.647C205.097 791.514 215.658 798.759 227.981 802.382"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <rect
                        x="0.9"
                        y="818.683"
                        width="84.4949"
                        height="81.506"
                        fill="#C75173"
                    />
                    <path
                        d="M0.899983 818.683L88.9155 760.723L155.807 845.852C155.807 845.852 111.82 878.969 83.6346 900.189"
                        fill="#C75173"
                    />
                    <path
                        d="M0.899983 818.683L88.9155 760.723L155.807 845.852C155.807 845.852 111.82 878.969 83.6346 900.189H0.899949L0.899983 818.683Z"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <path
                        d="M68.6727 775.213C68.6727 775.213 81.428 800.221 92.4369 814.155C104.093 828.907 126.763 847.663 126.763 847.663"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke="#25292B"
                    />
                    <defs>
                        <path
                            id="stroke0_99_136"
                            d="M407.532 598.979C387.817 569.818 347.154 572.353 347.154 600.247C347.154 628.14 379.191 652.229 407.532 671.247C435.873 652.229 467.911 628.14 467.911 600.247C467.911 572.353 427.248 569.818 407.532 598.979Z"
                        />
                    </defs>
                </svg>

                <div className="flex flex-col items-center px-6 pb-10 text-center lg:items-end lg:px-0 lg:pb-0 lg:pr-12 lg:pt-24 lg:text-right">
                    <h1 className="font-['Noto_Serif_SC'] text-[40px] font-bold not-italic leading-[1.3] text-[#1C1E1F] md:text-[64px] lg:text-[96px]">
                        Hunger ends,
                        <br />
                        when hands
                        <br />
                        are lent
                    </h1>

                    <p className="mt-6 font-['Inclusive_Sans'] text-[18px] font-normal not-italic leading-[1.3] text-[#1C1E1F] lg:mt-8 lg:text-[24px]">
                        Join Damien&rsquo;s Food Pantry, help end hunger in
                        <br className="hidden lg:block" />
                        {" "}the South Coast region of Massachusetts
                    </p>

                    <div className="mt-8 flex flex-col items-center gap-6 lg:mt-16 lg:items-end">
                        <Link
                        href="/apply"
                        className="rounded-full bg-[#1C1E1F] px-8 py-3 text-lg font-medium text-white lg:text-xl"
                        >
                        Apply to be Volunteer
                        </Link>

                        <div className="flex flex-col gap-4 sm:flex-row lg:gap-6">
                        <Link
                            href="/admin/sign-in"
                            className="rounded-full border border-black px-8 py-3 text-lg font-medium text-black lg:text-xl"
                        >
                            Admin Sign-in
                        </Link>

                        <Link
                            href="/sign-in"
                            className="rounded-full border border-black px-8 py-3 text-lg font-medium text-black lg:text-xl"
                        >
                            Volunteer Sign-in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </section>
);
}