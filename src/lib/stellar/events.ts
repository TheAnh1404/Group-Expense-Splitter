import { rpc } from "@stellar/stellar-sdk";
import { SOROBAN_RPC_URL, CONTRACT_ID, IS_CONTRACT_DEPLOYED } from "./config";

export function listenToContractEvents(onEvent: (event: any) => void) {
  // Don't poll if no contract is deployed
  if (!IS_CONTRACT_DEPLOYED) {
    return () => {}; // no-op unsubscribe
  }

  // Horizon/Soroban events are typically retrieved by polling `getEvents` on the RPC server
  const server = new rpc.Server(SOROBAN_RPC_URL);
  
  let lastLedger = 0;
  let intervalId: any;

  const pollEvents = async () => {
    try {
      if (lastLedger === 0) {
        const latestLedger = await server.getLatestLedger();
        lastLedger = latestLedger.sequence;
      }
      
      const eventsResponse = await server.getEvents({
        startLedger: lastLedger,
        filters: [
          {
            type: "contract",
            contractIds: [CONTRACT_ID],
          }
        ],
        limit: 100,
      });

      if (eventsResponse.events && eventsResponse.events.length > 0) {
        for (const event of eventsResponse.events) {
            onEvent(event);
        }
      }

      // Update the ledger number to poll from
      if (eventsResponse.latestLedger) {
          lastLedger = Number(eventsResponse.latestLedger) + 1;
      }
    } catch (e) {
      console.error("Error polling contract events:", e);
    }
  };

  // Start polling every 5 seconds
  intervalId = setInterval(pollEvents, 5000);

  // Return unsubscribe function
  return () => {
    clearInterval(intervalId);
  };
}
