/**
 * Formats a Stellar public key into a shortened version (e.g., GABC...XYZ1).
 */
export function formatAddress(address: string | null): string {
    if (!address) return '';
    if (address.length < 10) return address;
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

/**
 * Calculates the split amount per person.
 */
export function calculateSplit(totalAmount: string, numPeople: number): string {
    const total = parseFloat(totalAmount);
    if (isNaN(total) || total <= 0 || isNaN(numPeople) || numPeople <= 0) {
        return "0.00";
    }
    return (total / numPeople).toFixed(2);
}
