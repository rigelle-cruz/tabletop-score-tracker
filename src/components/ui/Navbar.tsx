const Navbar = () => (
  <nav >
    <h1>Tabletop Score Tracker</h1>
    <p>[grid view] [list view]</p>

    <button
      onClick={() => {
        // You can replace this with navigation or state logic as needed
        // For example, using a callback or context to add a player card
        window.dispatchEvent(new CustomEvent('create-player-card'));
      }}
    >
      Create Player Card
    </button>
  </nav>
);

export default Navbar;
