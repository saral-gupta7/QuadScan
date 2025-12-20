const Footer = () => {
  return (
    <footer className="w-full border-t border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 py-3 text-xs text-neutral-500">
        © {new Date().getFullYear()} QuadScan
      </div>
    </footer>
  );
};

export default Footer;
