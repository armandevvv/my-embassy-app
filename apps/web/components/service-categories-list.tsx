import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardFooter,
  CardContent,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";

export type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  details?: string;
};

interface ServiceCategoriesListProps {
  items: ServiceCategory[];
}

export function ServiceCategoriesList({ items }: ServiceCategoriesListProps) {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
      {items.map((item) => (
        <Card key={item.id} className="@container/card">
          <CardHeader>
            <CardDescription>نوع خدمت</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-xl">
              {item.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </CardContent>
          <CardFooter className="flex-col items-end gap-1.5 text-sm">
            <div className="flex flex-col md:flex-row gap-2 justify-start">
              <Button variant="outline" size="sm" className="cursor-pointer">
                مشاهده جزئیات
              </Button>
              <Button className="cursor-pointer" size="sm">
                اضافه کردن به سبد
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
