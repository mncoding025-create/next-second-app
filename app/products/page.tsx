//Basic Routing Page -> /products (/ ชั้นเดียว)
import { Itim, Srisakdi } from "next/font/google";
import localFont from "next/font/local";

const FFTeddyDemo = localFont({
  src: "../fonts/FFTeddyDemo.ttf",
});

const itim = Itim({
    subsets: ["thai", "latin"],
    weight: ["400"],
});

const srisakdi = Srisakdi({
    subsets: ["thai", "latin"],
    weight: ["400", "700"],
});

export default function Page() {
    return (
        <div>
            <h1>
                Product Page
            </h1>
            <hr />
            <h1>สวัสดี</h1>
            <h1 className={`${itim.className}`}>ลาก่อน ใช้ font Itim</h1>
            <h1 className={`${srisakdi.className}`}>บายบาย ใช้ font Srisakdi</h1>
            <hr />
            <h1 className={`${FFTeddyDemo.className}`}>Hello, World!</h1>
        </div>
    );
}