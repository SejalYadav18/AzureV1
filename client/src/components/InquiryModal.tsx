import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Loader2 } from "lucide-react";
import { z } from "zod";

type InquiryType = "brochure" | "register" | "callback";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: InquiryType;
}

const titles: Record<InquiryType, string> = {
  brochure: "Download Exclusive Brochure",
  register: "Pre-Register for Preview",
  callback: "Request an Instant Callback",
};

const descriptions: Record<InquiryType, string> = {
  brochure: "Discover the details of Azure Residences. Please provide your details to receive the digital brochure.",
  register: "Secure your priority access to the finest residences in Versova.",
  callback: "Leave your number and our relationship manager will call you immediately.",
};

// Form schema - we'll set the 'type' field automatically
const formSchema = insertInquirySchema.omit({ type: true });
type FormData = z.infer<typeof formSchema>;

export function InquiryModal({ isOpen, onClose, type }: InquiryModalProps) {
  const mutation = useCreateInquiry();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(
      { ...data, type },
      {
        onSuccess: () => {
          form.reset();
          onClose();
        },
      }
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] border-gold bg-white">
        <DialogHeader className="space-y-3 text-center">
          <DialogTitle className="text-2xl font-serif text-azure">{titles[type]}</DialogTitle>
          <DialogDescription className="text-muted-foreground font-light">
            {descriptions[type]}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-azure font-medium">Full Name</Label>
            <Input
              id="name"
              placeholder="e.g. Alexander Sterling"
              className="border-gray-200 focus:border-gold focus:ring-gold/20"
              {...form.register("name")}
            />
            {form.formState.errors.name && (
              <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-azure font-medium">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                className="border-gray-200 focus:border-gold focus:ring-gold/20"
                {...form.register("email")}
              />
              {form.formState.errors.email && (
                <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-azure font-medium">Phone Number</Label>
              <Input
                id="phone"
                placeholder="+91 98765 43210"
                className="border-gray-200 focus:border-gold focus:ring-gold/20"
                {...form.register("phone")}
              />
              {form.formState.errors.phone && (
                <p className="text-sm text-red-500">{form.formState.errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-azure font-medium">Message (Optional)</Label>
            <Textarea
              id="message"
              placeholder="I am interested in the 3 BHK Penthouse..."
              className="resize-none border-gray-200 focus:border-gold focus:ring-gold/20"
              rows={3}
              {...form.register("message")}
            />
          </div>

          <Button
            type="submit"
            disabled={mutation.isPending}
            className="w-full h-12 bg-azure hover:bg-azure/90 text-white font-medium text-lg tracking-wide rounded-sm transition-all duration-300"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Submit Request"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
