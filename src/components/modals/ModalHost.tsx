"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { useUI } from "@/store/ui";

// Modal bodies are code-split: nothing here is downloaded until a modal first opens.
const Loading = () => (
  <div className="space-y-3 p-6" aria-busy="true">
    <div className="skeleton h-40 w-full" />
    <div className="skeleton h-5 w-2/3" />
    <div className="skeleton h-4 w-1/3" />
  </div>
);
const LocationModal = dynamic(() => import("./LocationModal").then((m) => m.LocationModal), { loading: Loading });
const SearchModal = dynamic(() => import("./SearchModal").then((m) => m.SearchModal), { loading: Loading });
const SubcategoryModal = dynamic(() => import("./SubcategoryModal").then((m) => m.SubcategoryModal), { loading: Loading });
const PackageModal = dynamic(() => import("./PackageModal").then((m) => m.PackageModal), { loading: Loading });
const ServiceModal = dynamic(() => import("./ServiceModal").then((m) => m.ServiceModal), { loading: Loading });
const ServiceModalFooter = dynamic(() => import("./ServiceModal").then((m) => m.ServiceModalFooter));

/** Renders whichever global modal is active in the UI store. */
export function ModalHost() {
  const m = useUI((s) => s.modal);
  const close = useUI((s) => s.closeModal);
  const pathname = usePathname();

  useEffect(() => {
    useUI.getState().closeModal();
  }, [pathname]);

  return (
    <>
      <Modal open={m?.type === "location"} onClose={close} label="Choose location" width="max-w-[480px]">
        <LocationModal onClose={close} />
      </Modal>
      <Modal open={m?.type === "search"} onClose={close} label="Search for services" width="max-w-[600px]">
        <SearchModal onClose={close} initial={m?.type === "search" ? m.query : ""} />
      </Modal>
      <Modal open={m?.type === "subcategory"} onClose={close} label="Choose a category" width="max-w-[560px]">
        {m?.type === "subcategory" && <SubcategoryModal tileId={m.tileId} onClose={close} />}
      </Modal>
      <Modal
        open={m?.type === "service"}
        onClose={close}
        label="Service details"
        width="max-w-[640px]"
        footer={m?.type === "service" ? <ServiceModalFooter serviceId={m.serviceId} onDone={close} /> : null}
      >
        {m?.type === "service" && <ServiceModal key={m.serviceId} serviceId={m.serviceId} scrollTo={m.scrollTo} />}
      </Modal>
      <Modal open={m?.type === "package"} onClose={close} label="Edit your package" width="max-w-[520px]">
        {m?.type === "package" && <PackageModal serviceId={m.serviceId} onClose={close} />}
      </Modal>
      <Modal open={m?.type === "confirm"} onClose={close} label={m?.type === "confirm" ? m.title : "Confirm"} width="max-w-[400px]">
        {m?.type === "confirm" && (
          <div className="p-6">
            <h2 className="text-xl font-bold">{m.title}</h2>
            {m.text && <p className="mt-2 text-sm text-muted">{m.text}</p>}
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={close} className="btn-outline flex-1 !py-3">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  m.onConfirm();
                  close();
                }}
                className={`btn-primary flex-1 ${m.danger ? "!bg-danger hover:!bg-danger/90" : ""}`}
              >
                {m.confirmLabel}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
