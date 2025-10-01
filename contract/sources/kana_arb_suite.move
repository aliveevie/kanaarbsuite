module kana_arb_suite::vault {
    use std::signer;
    use aptos_framework::coin::{Self, Coin};
    use aptos_framework::aptos_coin::AptosCoin;
    use aptos_framework::account;
    use aptos_framework::event;

    /// Error codes
    const E_VAULT_NOT_INITIALIZED: u64 = 1;
    const E_INSUFFICIENT_BALANCE: u64 = 2;
    const E_ALREADY_FOLLOWING: u64 = 3;
    const E_NOT_FOLLOWING: u64 = 4;

    /// Vault stores user deposits and tracks positions
    struct Vault has key {
        /// User's deposited balance in APT
        balance: Coin<AptosCoin>,
        /// Total value locked
        tvl: u64,
        /// Events
        deposit_events: event::EventHandle<DepositEvent>,
        withdraw_events: event::EventHandle<WithdrawEvent>,
    }

    /// User position tracking
    struct UserPosition has key {
        /// Total deposited amount
        total_deposited: u64,
        /// Total withdrawn amount
        total_withdrawn: u64,
        /// Current balance
        current_balance: u64,
        /// Leader being followed (0x0 if none)
        following_leader: address,
    }

    /// Events
    struct DepositEvent has drop, store {
        user: address,
        amount: u64,
        timestamp: u64,
    }

    struct WithdrawEvent has drop, store {
        user: address,
        amount: u64,
        timestamp: u64,
    }

    struct FollowEvent has drop, store {
        follower: address,
        leader: address,
    }

    struct UnfollowEvent has drop, store {
        follower: address,
        leader: address,
    }

    /// Initialize vault for the user
    fun init_module(deployer: &signer) {
        let deployer_addr = signer::address_of(deployer);
        if (!exists<Vault>(deployer_addr)) {
            move_to(deployer, Vault {
                balance: coin::zero<AptosCoin>(),
                tvl: 0,
                deposit_events: account::new_event_handle<DepositEvent>(deployer),
                withdraw_events: account::new_event_handle<WithdrawEvent>(deployer),
            });
        };
    }

    /// Deposit funds into the vault
    public entry fun deposit(
        user: &signer,
        amount: u64,
    ) acquires Vault, UserPosition {
        let user_addr = signer::address_of(user);
        
        // Initialize user position if needed
        if (!exists<UserPosition>(user_addr)) {
            move_to(user, UserPosition {
                total_deposited: 0,
                total_withdrawn: 0,
                current_balance: 0,
                following_leader: @0x0,
            });
        };

        // Transfer coins to vault
        let coins = coin::withdraw<AptosCoin>(user, amount);
        let vault = borrow_global_mut<Vault>(@kana_arb_suite);
        coin::merge(&mut vault.balance, coins);
        vault.tvl = vault.tvl + amount;

        // Update user position
        let position = borrow_global_mut<UserPosition>(user_addr);
        position.total_deposited = position.total_deposited + amount;
        position.current_balance = position.current_balance + amount;

        // Emit event
        event::emit_event(&mut vault.deposit_events, DepositEvent {
            user: user_addr,
            amount,
            timestamp: aptos_framework::timestamp::now_seconds(),
        });
    }

    /// Withdraw funds from the vault
    public entry fun withdraw(
        user: &signer,
        amount: u64,
    ) acquires Vault, UserPosition {
        let user_addr = signer::address_of(user);
        
        assert!(exists<UserPosition>(user_addr), E_VAULT_NOT_INITIALIZED);
        
        let position = borrow_global_mut<UserPosition>(user_addr);
        assert!(position.current_balance >= amount, E_INSUFFICIENT_BALANCE);

        // Transfer coins from vault to user
        let vault = borrow_global_mut<Vault>(@kana_arb_suite);
        let coins = coin::extract(&mut vault.balance, amount);
        coin::deposit(user_addr, coins);
        vault.tvl = vault.tvl - amount;

        // Update user position
        position.total_withdrawn = position.total_withdrawn + amount;
        position.current_balance = position.current_balance - amount;

        // Emit event
        event::emit_event(&mut vault.withdraw_events, WithdrawEvent {
            user: user_addr,
            amount,
            timestamp: aptos_framework::timestamp::now_seconds(),
        });
    }

    /// Follow a leader for copy trading
    public entry fun follow_leader(
        user: &signer,
        leader: address,
    ) acquires UserPosition {
        let user_addr = signer::address_of(user);
        
        if (!exists<UserPosition>(user_addr)) {
            move_to(user, UserPosition {
                total_deposited: 0,
                total_withdrawn: 0,
                current_balance: 0,
                following_leader: @0x0,
            });
        };

        let position = borrow_global_mut<UserPosition>(user_addr);
        assert!(position.following_leader == @0x0, E_ALREADY_FOLLOWING);
        
        position.following_leader = leader;
    }

    /// Unfollow the current leader
    public entry fun unfollow_leader(
        user: &signer,
    ) acquires UserPosition {
        let user_addr = signer::address_of(user);
        assert!(exists<UserPosition>(user_addr), E_VAULT_NOT_INITIALIZED);
        
        let position = borrow_global_mut<UserPosition>(user_addr);
        assert!(position.following_leader != @0x0, E_NOT_FOLLOWING);
        
        position.following_leader = @0x0;
    }

    // ======================== View Functions ========================

    #[view]
    /// Get total value locked in the vault
    public fun get_tvl(): u64 acquires Vault {
        if (!exists<Vault>(@kana_arb_suite)) {
            return 0
        };
        borrow_global<Vault>(@kana_arb_suite).tvl
    }

    #[view]
    /// Get user's current balance
    public fun get_user_balance(user_addr: address): u64 acquires UserPosition {
        if (!exists<UserPosition>(user_addr)) {
            return 0
        };
        borrow_global<UserPosition>(user_addr).current_balance
    }

    #[view]
    /// Get user's position details
    public fun get_user_position(user_addr: address): (u64, u64, u64, address) acquires UserPosition {
        if (!exists<UserPosition>(user_addr)) {
            return (0, 0, 0, @0x0)
        };
        let position = borrow_global<UserPosition>(user_addr);
        (
            position.total_deposited,
            position.total_withdrawn,
            position.current_balance,
            position.following_leader
        )
    }

    #[view]
    /// Check if vault is initialized
    public fun is_vault_initialized(): bool {
        exists<Vault>(@kana_arb_suite)
    }

    #[view]
    /// Check if user has a position
    public fun has_position(user_addr: address): bool {
        exists<UserPosition>(user_addr)
    }

    // ======================== Test Helpers ========================

    #[test_only]
    public fun init_module_for_test(deployer: &signer) {
        init_module(deployer);
    }
}

