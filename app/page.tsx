//หน้า HOME PAGE Root -> /
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <h1>ID 6752410026</h1>
      <h1>Name : Chakrit Boonchuay</h1>
      <hr />
      <h3>Link to Basic Routing Page</h3>
      <Link href="/register">[หน้า Register Page]</Link><br />
      <Link href="/products">[หน้า Product Page]</Link><br />
      <Link href="/member">[หน้า Member Page]</Link>
      
      <hr />
      <h3>Link to Nested Routing Page</h3>
      <Link href="/products/keyboard">[Keyboard Page]</Link><br />
      <Link href="/products/mouse">[Mouse Page]</Link><br />
      <Link href="/products/notebook/acer">[Acer Notebook Page]</Link><br />
      <Link href="/products/notebook/lenovo">[Lenovo Notebook Page]</Link>
    </div>
  );
}