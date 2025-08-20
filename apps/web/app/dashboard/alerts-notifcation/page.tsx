import Image from "next/image";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs";
export default function AlertNotifcationPage() {
  return (
    <div className="flex flex-col items-center h-full gap-y-6">
      <div className="text-center flex flex-col gap-y-4 items-center">
        <Image
          width={200}
          height={200}
          src="https://liara.ir/assets/images/forbidden.svg"
          alt="Alert Background"
        />
        <h1 className="text-4xl font-black">اطلاع رسانی و هشدار</h1>
        <p className="text-base text-muted-foreground max-w-2xl leading-8">
          در این صفحه شمات از آخرین تغییرات و اطلاع رسانی ها و وضعیت سیستم مطلع
          میشوید با سپاس از همراهی شما
        </p>
      </div>
      <Tabs defaultValue="password">
        <TabsList className="w-full sm:w-xl sm:max-w-3xl ">
          <TabsTrigger value="account">اطلاع رسانی ها</TabsTrigger>
          <TabsTrigger value="password">هشدار ها</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          Make changes to your account here.
        </TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
      </Tabs>
    </div>
  );
}
