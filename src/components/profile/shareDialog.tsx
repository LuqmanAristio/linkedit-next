"use client";

import { Check, Copy, Download, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { displayProfileUrl, publicProfileUrl } from "@/lib/publicUrl";

interface ShareDialogProps {
  slug: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ShareDialog({ slug, open, onOpenChange }: ShareDialogProps) {
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const url = publicProfileUrl(slug);

  // `qrcode` is only needed when the dialog opens, so keep it out of the
  // initial bundle.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    import("qrcode")
      .then((mod) =>
        mod.toDataURL(url, {
          width: 512,
          margin: 2,
          color: { dark: "#1f1436", light: "#ffffff" },
        })
      )
      .then((dataUrl) => {
        if (!cancelled) setQr(dataUrl);
      })
      .catch(() => setQr(null));

    return () => {
      cancelled = true;
    };
  }, [open, url]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy — select the link and copy manually");
    }
  };

  const handleNativeShare = async () => {
    // Desktop browsers mostly lack the Web Share API — copying is the fallback.
    if (!navigator.share) {
      await handleCopy();
      toast.success("Link copied to your clipboard");
      return;
    }
    try {
      await navigator.share({ title: `@${slug}`, url });
    } catch {
      // The user dismissed the sheet; nothing to report.
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Share your page</DialogTitle>
          <DialogDescription>{displayProfileUrl(slug)}</DialogDescription>
        </DialogHeader>

        <div className="bg-muted/50 mx-auto grid size-48 place-items-center rounded-xl border p-2">
          {qr ? (
            // A data URL of a generated QR code — next/image adds nothing here.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qr} alt={`QR code for ${displayProfileUrl(slug)}`} className="size-full" />
          ) : (
            <span className="loader text-muted-foreground" />
          )}
        </div>

        <div className="flex gap-2">
          <Input readOnly value={url} className="font-mono text-xs" />
          <Button
            variant="outline"
            size="icon"
            aria-label="Copy link"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="text-success size-4" />
            ) : (
              <Copy className="size-4" />
            )}
          </Button>
        </div>

        <div className="flex gap-2">
          {qr && (
            <Button variant="outline" className="flex-1" asChild>
              <a href={qr} download={`${slug}-qr.png`}>
                <Download className="size-4" />
                Save QR
              </a>
            </Button>
          )}
          <Button className="flex-1" onClick={handleNativeShare}>
            <Share2 className="size-4" />
            Share
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
