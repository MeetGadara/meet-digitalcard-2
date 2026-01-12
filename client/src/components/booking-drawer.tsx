import { Drawer } from "vaul";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { X } from "lucide-react";

interface BookingDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function BookingDrawer({ open, onOpenChange }: BookingDrawerProps) {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi({ namespace: "30min" });
            cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
        })();
    }, []);

    return (
        <Drawer.Root open={open} onOpenChange={onOpenChange}>
            <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50 backdrop-blur-[2px]" />
                <Drawer.Content className="bg-background flex flex-col rounded-t-[10px] h-[85vh] fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 outline-none">
                    <div className="p-4 bg-background border-b border-white/5 flex items-center justify-between rounded-t-[10px]">
                        <div className="flex-1" /> {/* Spacer */}
                        <div className="w-12 h-1.5 bg-muted rounded-full opacity-20 absolute left-1/2 -translate-x-1/2" />
                        <button
                            onClick={() => onOpenChange(false)}
                            className="p-2 rounded-full hover:bg-white/5 transition-colors"
                        >
                            <X className="w-5 h-5 text-muted-foreground" />
                        </button>
                    </div>
                    <div className="flex-1 bg-background overflow-hidden relative">
                        <Cal
                            namespace="30min"
                            calLink="the-big3/30min"
                            style={{ width: "100%", height: "100%", overflow: "scroll" }}
                            config={{ layout: "month_view" }}
                        />
                    </div>
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );
}
