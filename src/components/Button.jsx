const Button = ({ text, className, href }) => (
    <a href={href} className={`${className ?? ""} cta-wrapper`}>
        <div className="cta-button group">
            <div className="bg-circle" />
            <span className="text">{text}</span>
            <div className="arrow-wrapper">
                <img src="/images/arrow-down.svg" alt="" />
            </div>
        </div>
    </a>
);

export default Button;
