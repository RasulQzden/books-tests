export default function Footer() {
  return (
    <footer className="border-t border-border text-text-muted text-center py-6 mt-auto">
      <p className="text-sm m-0">Тесты по книгам &copy; {new Date().getFullYear()}</p>
    </footer>
  );
}
