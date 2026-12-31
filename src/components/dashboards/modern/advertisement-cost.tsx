;
import { CardContent } from "@/components/ui/card";
import { DashboardCard } from "../../shared/dashboard-card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Box } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdvertisementCost() {

  return (
    <DashboardCard className="py-6">
      <CardContent className="flex justify-between flex-row px-6">
        <div className="flex flex-col items-start gap-4 w-full">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-normal text-foreground">
                Purchase Orders
              </h2>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-semibold">1.72m</p>
                <Badge className="bg-teal-500/10! text-teal-800! dark:bg-teal-500/15! dark:text-teal-300!">40%</Badge>
              </div>
            </div>
            <div className="border border-border p-2.5 w-fit rounded-md">
              <Box size={16} aria-hidden="true" />
            </div>
          </div>
          <Button variant={'outline'} className="flex gap-1.5 px-4 py-2 h-auto rounded-md cursor-pointer">
            See Statistics
            <span aria-hidden="true">
              <ArrowRight width={18} height={18} />
            </span>
          </Button>
        </div>
      </CardContent>
    </DashboardCard>
  );
}
