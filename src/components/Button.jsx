
const Button = ({name}) => {
  return (
    <button>{name.at(0).toUpperCase() + name.slice(1)}</button>
  )
}

export default Button