import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {text: ''}

  onChangeInput = event => {
    this.setState({text: event.target.value})
  }

  render() {
    const {text} = this.state
    const lettersCount = text.length

    return (
      <div className="bg">
        <div className="content-container">
          <h1 className="head">
            Calculate the <br />
            Letters <br />
            You Enter
          </h1>

          <label htmlFor="phraseInput" className="label">
            Enter the Phrase
          </label>

          <input
            type="text"
            id="phraseInput"
            placeholder="Type here..."
            className="input"
            onChange={this.onChangeInput}
          />

          <div className="count-box">
            <p className="count">No.of letters: {lettersCount}</p>
          </div>
        </div>

        <div className="img-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
            alt="letters calculator"
            className="image"
          />
        </div>
      </div>
    )
  }
}

export default LettersCalculator
