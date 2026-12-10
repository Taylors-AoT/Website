import { sharedStyles } from '../../styles/shared';

export const styles = {
    container: `${sharedStyles.pageContainer} max-w-5xl mx-auto`,
    title: "text-4xl font-bold text-white mb-10 text-center",
    listContainer: "space-y-6",
    eventCard: "flex flex-col md:flex-row bg-gray-900/40 backdrop-blur-md border border-gray-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300",
    dateBox: "bg-gray-800/80 p-6 flex flex-col items-center justify-center min-w-[120px] border-b md:border-b-0 md:border-r border-gray-700",
    dateDay: "text-3xl font-bold text-cyan-400",
    dateMonth: "text-sm text-gray-300 uppercase tracking-widest",
    contentBox: "p-6 flex-1 flex flex-col justify-center",
    eventTitle: "text-xl font-bold text-white mb-2",
    eventMeta: "flex items-center text-sm text-gray-400 mb-3 space-x-4",
    eventDesc: "text-gray-300 text-sm mb-4",
    signatureBadge: "inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full mb-2 self-start",
    detailsButton: "group inline-flex self-start items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white",
    
    // Signature Event Detail Styles
    sigContainer: "fixed inset-0 z-[45] flex items-center justify-center overflow-hidden bg-slate-950/45 px-4 pb-24 pt-24 backdrop-blur-[2px] sm:px-6",
    sigCard: "relative max-h-[calc(100vh-12rem)] w-full max-w-2xl overflow-y-auto rounded-3xl border border-cyan-400/40 bg-slate-900/95 p-4 shadow-[0_20px_80px_rgba(6,182,212,0.18)] sm:p-6",
    sigClose: "absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/60 text-gray-300 transition hover:border-cyan-300/60 hover:bg-cyan-400/15 hover:text-white",
    sigTitle: "mb-4 pr-12 text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 sm:text-4xl",
    sigImage: "mb-4 h-40 w-full rounded-2xl border border-white/10 object-cover shadow-lg sm:h-48",
};
