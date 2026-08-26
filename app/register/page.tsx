
//Basic Routing -> /register (/ ชั้นเดียว)
import Image from "next/image";
import laptop1 from "../../assets/images/laptop1.png"; // อ้างอิงรูปจากโฟล์เดอร์ assets/images
import laptop2 from "../../assets/images/laptop2.png"; // อ้างอิงรูปจากโฟล์เดอร์ assets/images

export default function Page() {
  return (
    <div>
      <h1 className="text-center mt-5 font-bold text-green-700">Register Page</h1>
      {/* อ้างอิงรูปจากโฟล์เดอร์ public */}
      <Image
        src="/laptop.png"
        alt="รูป notebook"
        width={150}
        height={150}
      />
      {/* อ้างอิงรูปจากโฟล์เดอร์ assets/images */}
      <Image
        src={laptop1}
        alt="Laptop"
        width={150}
        height={150}
        className="border-2 border-red-500 rounded-2x1 p-2 mt-2 ml-auto"
      />
      <Image
        src={laptop2}
        alt="Another Laptop"
        width={150}
        height={150}
        className="border-2 border-green-500 rounded-2x1 p-2 mt-2"
      />
      {/* อ้างอิงรูปจากโฟล์เดอร์ assets/images */}
       <Image
        src="https://images.pexels.com/photos/12365433/pexels-photo-12365433.jpeg"
        alt="Another"
        width={150}
        height={150}
        className="border-2 border-green-500 rounded-2x1 p-2 mt-2"
      />


    </div>
  );
}