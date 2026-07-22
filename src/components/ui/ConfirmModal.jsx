"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuTriangleAlert, LuX } from "react-icons/lu";

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger", // "danger" | "warning" | "info"
  isLoading = false,
  showConfirm = true,
}) {
  const variants = {
    danger: {
      icon: "bg-rose-500/10 text-rose-500 border-rose-500/20",
      button: "bg-rose-600 hover:bg-rose-700 shadow-rose-500/20",
    },
    warning: {
      icon: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      button: "bg-amber-600 hover:bg-amber-700 shadow-amber-500/20",
    },
    info: {
      icon: "bg-violet-500/10 text-violet-500 border-violet-500/20",
      button: "bg-violet-600 hover:bg-violet-700 shadow-violet-500/20",
    },
  };

  const v = variants[variant] || variants.danger;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="relative w-full max-w-sm bg-white dark:bg-[#110326] border border-violet-100 dark:border-violet-900/40 rounded-2xl shadow-2xl p-6 flex flex-col gap-5"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 h-7 w-7 rounded-lg hover:bg-violet-100 dark:hover:bg-violet-900/30 flex items-center justify-center text-violet-500 transition-colors cursor-pointer"
            >
              <LuX className="h-4 w-4" />
            </button>

            {/* Icon + Title */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className={`h-12 w-12 rounded-2xl border flex items-center justify-center ${v.icon}`}>
                <LuTriangleAlert className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-sm font-black text-violet-955 dark:text-white">
                {title}
              </h3>
              <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/60 leading-relaxed max-w-xs">
                {message}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 w-full">
              {showConfirm ? (
                <>
                  <button
                    onClick={onClose}
                    disabled={isLoading}
                    className="flex-1 py-2.5 rounded-xl border border-violet-200 dark:border-violet-800 text-xs font-black text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/30 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {cancelText}
                  </button>
                  <button
                    onClick={onConfirm}
                    disabled={isLoading}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-black text-white shadow-lg transition-all cursor-pointer disabled:opacity-50 ${v.button}`}
                  >
                    {isLoading ? "Processing..." : confirmText}
                  </button>
                </>
              ) : (
                <button
                  onClick={onClose}
                  disabled={isLoading}
                  className={`w-full py-2.5 rounded-xl text-xs font-black text-white shadow-lg transition-all cursor-pointer disabled:opacity-50 ${v.button}`}
                >
                  {cancelText}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
