"use client";

import { useState } from "react";
import { baseUrl } from "@/lib/api/baseUrl";
import { authHeader } from "@/lib/api/server";
import { authClient } from "@/lib/auth-client";
import {
  Modal,
  Button,
  Input,
  useOverlayState,
} from "@heroui/react";
import toast from "react-hot-toast";

const DonateModal = ({ donation }) => {
  const state = useOverlayState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleConfirmDonation = async () => {
    if (!user) {
      toast.error("You must be logged in to confirm a donation request.");
      return;
    }

    setIsSubmitting(true);

    const donationInfo = {
      donorName: user.name,
      donorEmail: user.email,
      status: "Inprogress",
    };

    try {
      const response = await fetch(`${baseUrl}/api/single-request/${donation._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(await authHeader())
        },
        body: JSON.stringify(donationInfo),
      });

      if (response.ok) {
        toast.success("Thank you! You have successfully stepped up to donate.");
        state.close();
        window.location.reload();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to register donation.");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Button
        className="w-full bg-[#7D0A0A] hover:bg-[#5F0D0D] text-white p-3 font-bold rounded-xl transition-all duration-200 active:scale-98 shadow-sm cursor-pointer"
        onPress={state.open}
      >
        Donate Now ❤️
      </Button>

      <Modal
        isOpen={state.isOpen}
        onOpenChange={state.setOpen}
        placement="center"
      >
        <Modal.Backdrop variant="opaque">
          <Modal.Container>
            <Modal.Dialog className="rounded-2xl p-2 bg-white dark:bg-slate-900 dark:border dark:border-slate-800">
              {({ close }) => (
                <>
                  <Modal.Header className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    Confirm Blood Donation
                  </Modal.Header>

                  <Modal.Body className="space-y-4">
                    <Input
                      label="Donor Name"
                      value={user?.name || ""}
                      readOnly
                    />

                    <Input
                      label="Donor Email"
                      value={user?.email || ""}
                      readOnly
                    />

                    <Input
                      label="Recipient Name"
                      value={donation?.recipientName || ""}
                      readOnly
                    />

                    <Input
                      label="Blood Group Required"
                      value={donation?.bloodGroup || ""}
                      readOnly
                    />
                  </Modal.Body>

                  <Modal.Footer className="pt-4 flex justify-end gap-3">
                    <Button
                      variant="light"
                      onPress={close}
                      disabled={isSubmitting}
                      className="font-semibold text-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      Cancel
                    </Button>

                    <Button
                      className="bg-[#7D0A0A] hover:bg-[#5F0D0D] text-white font-bold transition-all"
                      color="danger"
                      isLoading={isSubmitting}
                      onPress={handleConfirmDonation}
                    >
                      {isSubmitting ? "Confirming..." : "Confirm Donation"}
                    </Button>
                  </Modal.Footer>
                </>
              )}
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
};

export default DonateModal;