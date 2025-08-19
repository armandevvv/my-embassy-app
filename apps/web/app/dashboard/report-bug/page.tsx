import Image from "next/image";
import ReportBugForm from "./report-bug-form";

const title = "<کشف آسیب‌پذیری/>";

export default function ReportBugPage() {
  return (
    <div className="flex flex-col items-center h-full gap-y-6">
      <div className="text-center flex flex-col gap-y-2 items-center">
        <Image
          width={300}
          height={300}
          src="https://liara.ir/assets/images/bugb.png"
          alt="Bug Background"
        />
        <h1 className="text-4xl font-black">{title}</h1>
        <p className="text-base text-muted-foreground max-w-2xl leading-8">
          ما در جستجوی محققان امنیتی با استعداد هستیم تا به ما در بهبود امنیت و
          کیفیت محصولات‌مان کمک کنند. اگر شما یک شکارچی باگ هستید یا علاقه‌مند
          به امنیت سایبری هستید، این یک فرصت عالی برای شماست تا مهارت‌های خود را
          به کار بگیرید و پاداش‌های جذابی دریافت کنید.
        </p>
      </div>
      <ReportBugForm />
    </div>
  );
}
