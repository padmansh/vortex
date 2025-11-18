const Plate = (props) => {
  const { color = "" } = props || {};
  return (
    <svg
      viewBox="570 144.5 340 340"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <clipPath id="b">
          <circle cx={500} cy={500} r={400} />
        </clipPath>
        <clipPath id="c">
          <circle cx={980} cy={500} r={400} />
        </clipPath>
        <clipPath id="d">
          <circle cx={740} cy={84.3} r={400} />
        </clipPath>
        <filter id="a">
          <feGaussianBlur in="SourceGraphic" stdDeviation={10} />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 40 -19.5" />
        </filter>
      </defs>
      <g filter="url(#a)">
        <g clipPath="url(#b)">
          <g clipPath="url(#c)">
            <g clipPath="url(#d)">
              <path fill={color || "#E8E8E8"} d="M0 0h1400v1400H0z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
export default Plate;
