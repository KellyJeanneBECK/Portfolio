import links from "../datas/links";

const NavLinks = ({ navStyle, separator }) => {
  return (
    <ul className={navStyle}>
      {links.map(({ num, name, route }) => {
        return (
          <li key={num}>
            <a href={`#${route}`}>
              {num}
              {separator} {name}
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default NavLinks;
