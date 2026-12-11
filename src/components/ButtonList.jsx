import Button from "./Button";

const buttons = ["all", "music", "sports", "gaming", "news", "movies", "fashion", "learning", "live"];

const ButtonList = () => {
  return (
    <div className="buttons-list">
        {buttons.map((button) => <Button key={button} name={button}/>)}
    </div>
  )
}

export default ButtonList