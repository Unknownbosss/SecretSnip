const Footer = () => {
  const year: Date = new Date();
  return (
    <footer className="py-8 text-center text-xs text-muted-foreground border-t border-border/50  bottom-0 w-full">
      <p>
        &copy; {year.getFullYear()} Vanish Secure Notes. Zero knowledge
        architecture.
      </p>
    </footer>
  );
};

export default Footer;
