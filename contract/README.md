# KanaArbSuite Contract

A professional, minimal DeFi smart contract on Aptos blockchain for managing vaults, deposits, withdrawals, and copy trading functionality integrated with Kana Labs Perpetual Futures.

## 🏗️ Architecture

### Contract Module: `kana_arb_suite::vault`

#### Core Features
1. **Vault Management** - Deposit and withdraw APT tokens
2. **Position Tracking** - Track user deposits, withdrawals, and balances
3. **Copy Trading** - Follow/unfollow trading leaders
4. **Event Emission** - Emit events for deposits and withdrawals

## 📋 Contract Structure

### Resources

#### `Vault`
- Stores the protocol's total value locked (TVL)
- Manages pooled APT coins
- Handles deposit and withdraw events

```move
struct Vault has key {
    balance: Coin<AptosCoin>,
    tvl: u64,
    deposit_events: event::EventHandle<DepositEvent>,
    withdraw_events: event::EventHandle<WithdrawEvent>,
}
```

#### `UserPosition`
- Tracks individual user data
- Monitors following status for copy trading

```move
struct UserPosition has key {
    total_deposited: u64,
    total_withdrawn: u64,
    current_balance: u64,
    following_leader: address,
}
```

### Entry Functions

#### `deposit(user: &signer, amount: u64)`
Deposit APT tokens into the vault.

**Parameters:**
- `user` - Signer of the transaction
- `amount` - Amount of APT to deposit (in Octas)

**Example:**
```bash
aptos move run \
  --function-id '0xYOUR_ADDRESS::vault::deposit' \
  --args u64:1000000000
```

#### `withdraw(user: &signer, amount: u64)`
Withdraw APT tokens from the vault.

**Parameters:**
- `user` - Signer of the transaction
- `amount` - Amount of APT to withdraw (in Octas)

**Errors:**
- `E_VAULT_NOT_INITIALIZED` (1) - User has no position
- `E_INSUFFICIENT_BALANCE` (2) - Insufficient balance

#### `follow_leader(user: &signer, leader: address)`
Follow a trading leader for copy trading.

**Parameters:**
- `user` - Signer of the transaction
- `leader` - Address of the leader to follow

**Errors:**
- `E_ALREADY_FOLLOWING` (3) - Already following a leader

#### `unfollow_leader(user: &signer)`
Unfollow the current trading leader.

**Parameters:**
- `user` - Signer of the transaction

**Errors:**
- `E_NOT_FOLLOWING` (4) - Not currently following anyone

### View Functions

#### `get_tvl(): u64`
Returns the total value locked in the vault.

#### `get_user_balance(user_addr: address): u64`
Returns the user's current balance.

#### `get_user_position(user_addr: address): (u64, u64, u64, address)`
Returns user's complete position data:
- Total deposited
- Total withdrawn
- Current balance
- Leader being followed (0x0 if none)

#### `is_vault_initialized(): bool`
Checks if the vault is initialized.

#### `has_position(user_addr: address): bool`
Checks if a user has a position.

## 🚀 Setup & Deployment

### Prerequisites
- [Aptos CLI](https://aptos.dev/tools/aptos-cli/) installed
- Active Aptos account with APT tokens

### Compile the Contract

```bash
cd contract
aptos move compile
```

### Run Tests

```bash
aptos move test
```

### Deploy to Testnet

```bash
aptos move publish \
  --named-addresses kana_arb_suite=YOUR_ADDRESS
```

### Deploy to Mainnet

```bash
aptos move publish \
  --named-addresses kana_arb_suite=YOUR_ADDRESS \
  --network mainnet
```

## 🧪 Testing

The contract includes comprehensive tests in `tests/test_vault.move`:

1. **test_deposit_and_withdraw** - Tests basic deposit and withdrawal flow
2. **test_follow_unfollow** - Tests copy trading follow/unfollow functionality
3. **test_withdraw_insufficient_balance** - Tests error handling for insufficient balance

Run all tests:
```bash
aptos move test
```

## 📊 Events

### DepositEvent
```move
struct DepositEvent {
    user: address,
    amount: u64,
    timestamp: u64,
}
```

### WithdrawEvent
```move
struct WithdrawEvent {
    user: address,
    amount: u64,
    timestamp: u64,
}
```

## 🔐 Security Features

- **Access Control** - All write operations require signer authentication
- **Balance Checks** - Validates sufficient balance before withdrawals
- **State Validation** - Ensures vault and positions are properly initialized
- **Error Handling** - Clear error codes for all failure scenarios

## 📝 Error Codes

| Code | Name | Description |
|------|------|-------------|
| 1 | E_VAULT_NOT_INITIALIZED | User position not initialized |
| 2 | E_INSUFFICIENT_BALANCE | Insufficient balance for withdrawal |
| 3 | E_ALREADY_FOLLOWING | Already following a leader |
| 4 | E_NOT_FOLLOWING | Not currently following any leader |

## 🔗 Integration with Frontend

The frontend can interact with this contract using the Aptos SDK:

```typescript
// Example: Deposit APT
await signAndSubmitTransaction({
  data: {
    function: `${MODULE_ADDRESS}::vault::deposit`,
    typeArguments: [],
    functionArguments: [amount],
  },
});

// Example: Get user balance
const balance = await aptos.view({
  function: `${MODULE_ADDRESS}::vault::get_user_balance`,
  typeArguments: [],
  functionArguments: [userAddress],
});
```

## 📦 Contract Address

**Current Address:** `0xc54b7181b561f12543e68f49efa040468350b38e1cee08c208657395acb546c8`

## 🤝 Contributing

This is a minimal production-ready contract. Future enhancements could include:
- Multi-token support (beyond APT)
- Leverage and margin trading
- Automated arbitrage execution
- Leader commission/fee structure
- Risk management parameters

## 📄 License

See LICENSE file in the root directory.

## 🔗 Resources

- [Aptos Documentation](https://aptos.dev/)
- [Move Language](https://move-language.github.io/move/)
- [Kana Labs](https://www.kanalabs.io/)

---

Built with ❤️ for the Aptos DeFi ecosystem

