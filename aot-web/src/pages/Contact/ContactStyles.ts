import { sharedStyles } from '../../styles/shared';

export const styles = {
    container: `${sharedStyles.pageContainer} max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start justify-center`,
    infoSection: "flex-1 w-full space-y-8",
    title: "text-4xl font-bold text-white mb-6",
    infoText: "text-gray-400 text-lg mb-8",
    contactItem: "flex items-start space-x-4 p-4 rounded-lg bg-gray-800/30 border border-gray-700/50",
    contactIconBox: "p-3 rounded-lg bg-cyan-500/10 text-cyan-400",
    label: "block text-sm text-gray-400 mb-1",
    value: "text-white font-medium",
    
    formSection: "flex-1 w-full bg-gray-900/40 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-xl",
    formTitle: "text-2xl font-bold text-white mb-6",
    inputGroup: "mb-6",
    inputLabel: "block text-sm font-medium text-gray-300 mb-2",
    input: "w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all",
    textarea: "w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all h-32 resize-none",
    submitBtn: "w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 disabled:opacity-50",
    successMsg: "mt-4 rounded-lg border border-green-500/50 bg-green-500/20 p-3 text-center text-green-400",
    errorMsg:"mt-4 rounded-lg border border-red-500/50 bg-red-500/20 p-3 text-center text-red-400"
};