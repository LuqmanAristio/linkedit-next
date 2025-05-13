import { CardDashboard } from "@/components/card/cardDashboard";

export default function Analytic() {
    return (
        <CardDashboard>
            <div className="flex flex-col items-center justify-center h-full">
                <h1 className="text-2xl font-bold">Analytics</h1>
                <p className="mt-4 text-gray-500">No analytics available yet.</p>
            </div>
        </CardDashboard>
    );
}