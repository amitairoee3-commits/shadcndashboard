import { useContext, useEffect } from "react";
import { TicketContext } from "@/context/ticket-context/index";
import { mutate } from "swr";
import { useLocation } from "react-router";



const TicketFilter = () => {
  const { tickets, setFilter } = useContext(TicketContext);
  const pendingC = tickets.filter(
    (t: { Status: string }) => t.Status === "Pending"
  ).length;
  const openC = tickets.filter(
    (t: { Status: string }) => t.Status === "Open"
  ).length;
  const closeC = tickets.filter(
    (t: { Status: string }) => t.Status === "Closed"
  ).length;
  const location = useLocation();
  const pathname = location.pathname

  // Reset Tickets on browser refresh

  const handleResetTickets = async () => {


    await mutate("/api/ticket");
  };

  useEffect(() => {
    const isPageRefreshed = sessionStorage.getItem("isPageRefreshed");
    if (isPageRefreshed === "true") {
      sessionStorage.removeItem("isPageRefreshed");
      handleResetTickets();
    }
  }, [pathname]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      sessionStorage.setItem("isPageRefreshed", "true");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <>
      <div className="grid grid-cols-12 gap-6">
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <button
            type="button"
            className="w-full p-8 bg-primary/5 border border-primary/20 text-center rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => setFilter("total_tickets")}
          >
            <span className="block text-2xl font-semibold">{tickets.length}</span>
            <span className="block text-base font-semibold">Total Tickets</span>
          </button>
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <button
            type="button"
            className="w-full p-8 bg-chart-4/12 border border-chart-4/20 text-center rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => setFilter("Pending")}
          >
            <span className="block text-2xl font-semibold">{pendingC}</span>
            <span className="block text-base font-semibold">Pending Tickets</span>
          </button>
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <button
            type="button"
            className="w-full p-8 bg-chart-2/12 border border-chart-2/20 text-center rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => setFilter("Open")}
          >
            <span className="block text-2xl font-semibold">{openC}</span>
            <span className="block text-base font-semibold">Open Tickets</span>
          </button>
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <button
            type="button"
            className="w-full p-8 bg-destructive/12 border border-destructive/20 text-center rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => setFilter("Closed")}
          >
            <span className="block text-2xl font-semibold">{closeC}</span>
            <span className="block text-base font-semibold">Closed Tickets</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default TicketFilter;
