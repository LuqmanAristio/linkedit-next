import { CardDashboard } from "@/components/card/cardDashboard";

export default function DashboardAdmin() {
    return (
        <div className="h-[88vh] flex flex-col gap-4">
            <div className="flex h-1/5 justify-between gap-3 items-center">
                <CardDashboard className="w-1/4 h-full" />
                <CardDashboard className="w-1/4 h-full" />
                <CardDashboard className="w-1/4 h-full" />
                <CardDashboard className="w-1/4 h-full" />
            </div>
            <div className="flex h-2/5 justify-between gap-3 items-center">
                <CardDashboard className="w-3/5 h-full" />
                <CardDashboard className="w-2/5 h-full" />
            </div>
            <div className="flex h-2/5 justify-between gap-3 items-center">
                <CardDashboard className="w-3/5 h-full" />
                <CardDashboard className="w-2/5 h-full" />
            </div>
        </div>
    );
}