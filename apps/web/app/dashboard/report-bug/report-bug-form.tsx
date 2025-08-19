"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";

import { Textarea } from "@workspace/ui/components/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";

import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: "نام و نام خانوادگی باید حداقل ۵ کاراکتر باشد.",
  }),
  email: z.email({ message: "لطفا یک ایمیل صحیح وارد نمایید" }),
  typeOfBug: z.enum(
    [
      "Critical Bug",
      "Security Issue",
      "SQL Injection",
      "System Behavior Change",
      "Other",
    ],
    {
      errorMap: () => ({ message: "لطفا یک گزینه را انتخاب نمایید." }),
    }
  ),
  description: z.string().min(300, {
    message: "توضیحات باید حداقل ۳۰۰ کاراکتر باشد.",
  }),
});

export default function ReportBugForm() {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      typeOfBug: "Critical Bug",
      description: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }
  return (
    <div className="max-w-3xl mx-auto p-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نام و نام خانوادگی</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormDescription>
                    لطفاً نام و نام خانوادگی خود را وارد کنید.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ایمیل شما</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormDescription>
                    ایمیل خود را وارد کنید تا بتوانیم با شما تماس بگیریم.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            <FormField
              control={form.control}
              name="typeOfBug"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>نوع آسیب پذیری کشف شده</FormLabel>
                  <Select
                    dir="rtl"
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="لطفا یکی از موارد زیر را انتخاب کنید" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Critical Bug">مشکل حیاتی</SelectItem>
                      <SelectItem value="Security Issue">
                        مشکل امنیتی
                      </SelectItem>
                      <SelectItem value="SQL Injection">تزریق SQL</SelectItem>
                      <SelectItem value="System Behavior Change">
                        اخلال در عملکرد سیستم
                      </SelectItem>
                      <SelectItem value="Other">سایر</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    لطفاً نوع آسیب‌پذیری کشف شده را انتخاب کنید.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>مراحل و گزارش کامل باگ به وجود آمده</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="لطفا به صورت دقیق و مرحله به مرحله باگ را توضیح دهید."
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  به باگ هایی که بدون جزییات کافی ارسال شوند، رسیدگی نخواهد شد.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-end">
            <Button className="cursor-pointer" type="submit">
              ثبت و ارسال
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
