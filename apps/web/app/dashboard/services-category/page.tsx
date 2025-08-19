import { ServiceCategoriesList } from "@/components/service-categories-list";

export default function ServicesCategoryPage() {
  return (
    <ServiceCategoriesList
      items={[
        {
          id: "1",
          title: "درخواست صدور پاسپورت",
          description: "این خدمت برای درخواست صدور پاسپورت جدید می‌باشد...",
        },
        {
          id: "2",
          title: "درخواست تثبیت هویت",
          description: "این خدمت برای تثبیت هویت افراد در سیستم می‌باشد...",
        },
        {
          id: "3",
          title: "درخواست تمدید پاسپورت",
          description: "این خدمت برای تمدید پاسپورت‌های قدیمی می‌باشد...",
        },
        {
          id: "4",
          title: "درخواست عقدنامه سفارتی",
          description: "این خدمت برای ثبت عقدنامه‌های رسمی در سفارت می‌باشد...",
        },
        {
          id: "5",
          title: "درخواست انحصار وراثت",
          description:
            "این خدمت برای ثبت انحصار وراثت و تقسیم ارثیه می‌باشد...",
        },
      ]}
    />
  );
}
