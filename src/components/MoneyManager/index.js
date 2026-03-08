import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    transactionList: [],
    title: '',
    amount: '',
    optionId: transactionTypeOptions[0].optionId,
    balance: 0,
    income: 0,
    expenses: 0,
  }

  addTitle = event => {
    this.setState({title: event.target.value})
  }

  addAmount = event => {
    this.setState({amount: event.target.value})
  }

  addType = event => {
    this.setState({optionId: event.target.value})
  }

  addNewTransaction = event => {
    event.preventDefault()
    const {title, amount, optionId} = this.state

    if (title === '' || amount === '') {
      alert('Please enter valid details')
      return
    }

    const typeOption = transactionTypeOptions.find(
      eachOption => eachOption.optionId === optionId,
    )
    const {displayText} = typeOption
    const newTransaction = {
      id: uuidv4(),
      title,
      amount: parseInt(amount),
      type: displayText,
    }

    this.setState(prevState => {
      let newBalance = prevState.balance
      let newIncome = prevState.income
      let newExpenses = prevState.expenses

      if (optionId === 'INCOME') {
        newBalance += parseInt(amount)
        newIncome += parseInt(amount)
      } else {
        newBalance -= parseInt(amount)
        newExpenses += parseInt(amount)
      }

      return {
        transactionList: [...prevState.transactionList, newTransaction],
        balance: newBalance,
        income: newIncome,
        expenses: newExpenses,
        title: '',
        amount: '',
        optionId: transactionTypeOptions[0].optionId,
      }
    })
  }

  deleteFunction = id => {
    const {transactionList, balance, income, expenses} = this.state
    const transactionToDelete = transactionList.find(each => each.id === id)
    const {amount, type} = transactionToDelete

    let newBalance = balance
    let newIncome = income
    let newExpenses = expenses

    if (type === 'Income') {
      newIncome -= amount
      newBalance -= amount
    } else {
      newExpenses -= amount
      newBalance += amount
    }

    const updatedTransactionList = transactionList.filter(
      each => each.id !== id,
    )

    this.setState({
      transactionList: updatedTransactionList,
      balance: newBalance,
      income: newIncome,
      expenses: newExpenses,
    })
  }

  render() {
    const {
      balance,
      income,
      expenses,
      title,
      amount,
      optionId,
      transactionList,
    } = this.state

    return (
      <div className="app-container">
        <div className="personDashboard">
          <h1 className="heading">Hi, Richard</h1>
          <p className="welcome-text">
            Welcome back to your{' '}
            <span className="specialColor">Money Manager</span>
          </p>
        </div>

        <MoneyDetails balance={balance} income={income} expenses={expenses} />

        <div className="bottom-container">
          <form className="addForm" onSubmit={this.addNewTransaction}>
            <h1 className="form-heading">Add Transaction</h1>
            <label className="input-label" htmlFor="title">
              TITLE
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={this.addTitle}
              className="input-element"
              placeholder="TITLE"
            />
            <label className="input-label" htmlFor="amount">
              AMOUNT
            </label>
            <input
              type="text"
              id="amount"
              value={amount}
              onChange={this.addAmount}
              className="input-element"
              placeholder="AMOUNT"
            />
            <label className="input-label" htmlFor="select">
              TYPE
            </label>
            <select
              id="select"
              className="input-element"
              value={optionId}
              onChange={this.addType}
            >
              {transactionTypeOptions.map(eachOption => (
                <option key={eachOption.optionId} value={eachOption.optionId}>
                  {eachOption.displayText}
                </option>
              ))}
            </select>
            <button type="submit" className="add-button">
              Add
            </button>
          </form>

          <div className="history-container">
            <h1 className="history-heading">History</h1>
            <div className="history-table-header">
              <p className="table-header-cell">Title</p>
              <p className="table-header-cell">Amount</p>
              <p className="table-header-cell">Type</p>
            </div>
            <ul className="history-list">
              {transactionList.map(eachTransaction => (
                <TransactionItem
                  key={eachTransaction.id}
                  details={eachTransaction}
                  deleteFunction={this.deleteFunction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
