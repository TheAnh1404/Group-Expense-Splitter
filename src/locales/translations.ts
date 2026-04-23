export type TranslationKey = 
    | 'appTitle'
    | 'appDescription'
    | 'footer'
    | 'walletConnect'
    | 'walletConnecting'
    | 'walletDisconnect'
    | 'walletNotConnectedTitle'
    | 'walletNotConnectedDesc'
    | 'walletErrorConn'
    | 'balanceTitle'
    | 'balanceFetching'
    | 'balanceError'
    | 'splitDetailsTitle'
    | 'splitDetailsSub'
    | 'totalBillLabel'
    | 'numParticipantsLabel'
    | 'amountPerPersonTitle'
    | 'amountPerPersonSub'
    | 'paymentListTitle'
    | 'paymentListSub'
    | 'yourShare'
    | 'covered'
    | 'placeholderAddress'
    | 'btnSend'
    | 'btnSending'
    | 'btnPaid'
    | 'invalidAddress'
    | 'txFailed';

export const translations: Record<'en' | 'vi', Record<TranslationKey, string>> = {
    en: {
        appTitle: 'Group Expense Splitter',
        appDescription: 'Split bills and send XLM easily using Stellar Testnet.',
        footer: '© 2024 StellarSplit. Built for Stellar Testnet.',
        walletConnect: 'Connect Freighter Wallet',
        walletConnecting: 'Connecting...',
        walletDisconnect: 'Disconnect',
        walletNotConnectedTitle: 'Wallet Not Connected',
        walletNotConnectedDesc: 'Connect your Freighter wallet to start splitting bills and sending payments.',
        walletErrorConn: 'Failed to connect Freighter. Please ensure it is installed and unlocked.',
        balanceTitle: 'Available Balance',
        balanceFetching: 'Fetching balance...',
        balanceError: 'Error fetching balance',
        splitDetailsTitle: 'Split Details',
        splitDetailsSub: 'Enter the bill information to calculate shares.',
        totalBillLabel: 'Total Bill Amount (XLM)',
        numParticipantsLabel: 'Number of Participants',
        amountPerPersonTitle: 'Amount per person',
        amountPerPersonSub: 'Equally divided among {n} participants',
        paymentListTitle: 'Payment List',
        paymentListSub: 'Enter Stellar addresses for the other participants and send XLM directly.',
        yourShare: 'Your Share',
        covered: 'Covered',
        placeholderAddress: 'Enter Stellar Address (G...)',
        btnSend: 'Send XLM',
        btnSending: 'Sending...',
        btnPaid: 'Paid',
        invalidAddress: 'Invalid address',
        txFailed: 'Transaction failed'
    },
    vi: {
        appTitle: 'Chia Tiền Nhóm',
        appDescription: 'Chia hóa đơn và gửi XLM dễ dàng trên Stellar Testnet.',
        footer: '© 2024 StellarSplit. Xây dựng cho Stellar Testnet.',
        walletConnect: 'Kết nối Ví Freighter',
        walletConnecting: 'Đang kết nối...',
        walletDisconnect: 'Ngắt kết nối',
        walletNotConnectedTitle: 'Chưa kết nối ví',
        walletNotConnectedDesc: 'Kết nối ví Freighter của bạn để bắt đầu chia hóa đơn và gửi thanh toán.',
        walletErrorConn: 'Lỗi kết nối Freighter. Hãy chắc chắn ví đã được cài đặt và mở khóa.',
        balanceTitle: 'Số Dư Khả Dụng',
        balanceFetching: 'Đang tải số dư...',
        balanceError: 'Lỗi khi tải số dư',
        splitDetailsTitle: 'Chi Tiết Chia Tiền',
        splitDetailsSub: 'Nhập thông tin hóa đơn để tính toán số tiền mỗi người.',
        totalBillLabel: 'Tổng hóa đơn (XLM)',
        numParticipantsLabel: 'Số người tham gia',
        amountPerPersonTitle: 'Số tiền mỗi người',
        amountPerPersonSub: 'Chia đều cho {n} người',
        paymentListTitle: 'Danh Sách Thanh Toán',
        paymentListSub: 'Nhập địa chỉ Stellar của những người khác và gửi XLM trực tiếp.',
        yourShare: 'Phần của bạn',
        covered: 'Đã lo',
        placeholderAddress: 'Nhập địa chỉ Stellar (G...)',
        btnSend: 'Gửi XLM',
        btnSending: 'Đang gửi...',
        btnPaid: 'Đã gửi',
        invalidAddress: 'Địa chỉ không hợp lệ',
        txFailed: 'Giao dịch thất bại'
    }
};
