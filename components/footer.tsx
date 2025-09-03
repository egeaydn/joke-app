import React from "react";

const Footer = () => {
  return (
    <footer className="w-full py-8 mt-8 bg-gradient-to-r from-pink-200 via-yellow-100 to-blue-200 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 border-t-4 border-yellow-300 dark:border-pink-600 flex flex-col items-center p-0 m-0">
      <div className="w-full px-6 py-4 flex flex-col items-center">
        <p className="text-lg font-bold text-pink-700 dark:text-yellow-300 mb-2">Şaka Makinesi © {new Date().getFullYear()}</p>
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">En komik şakalar, en eğlenceli anlar!</p>
        <div className="flex gap-4 mt-2">
          <a href="https://github.com/heroui-inc/heroui" target="_blank" rel="noopener" className="text-blue-600 hover:text-pink-600 font-semibold">GitHub</a>
          <a href="https://heroui.com" target="_blank" rel="noopener" className="text-pink-600 hover:text-blue-600 font-semibold">HeroUI</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
