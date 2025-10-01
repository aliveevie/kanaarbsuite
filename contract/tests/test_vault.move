#[test_only]
module kana_arb_suite::test_vault {
    use std::signer;
    use aptos_framework::coin;
    use aptos_framework::aptos_coin::{Self, AptosCoin};
    use aptos_framework::timestamp;
    use kana_arb_suite::vault;

    /// Initialize test environment
    fun setup_test(aptos_framework: &signer, deployer: &signer, user: &signer): (address, address) {
        // Initialize timestamp for events
        timestamp::set_time_has_started_for_testing(aptos_framework);
        
        // Initialize AptosCoin
        let (burn_cap, mint_cap) = aptos_coin::initialize_for_test(aptos_framework);
        
        let deployer_addr = signer::address_of(deployer);
        let user_addr = signer::address_of(user);

        // Register accounts for AptosCoin
        coin::register<AptosCoin>(deployer);
        coin::register<AptosCoin>(user);

        // Mint test coins
        let coins = coin::mint<AptosCoin>(10000, &mint_cap);
        coin::deposit(user_addr, coins);

        // Initialize vault
        vault::init_module_for_test(deployer);

        // Cleanup caps
        coin::destroy_burn_cap(burn_cap);
        coin::destroy_mint_cap(mint_cap);

        (deployer_addr, user_addr)
    }

    #[test(aptos_framework = @0x1, deployer = @kana_arb_suite, user = @0x123)]
    fun test_deposit_and_withdraw(
        aptos_framework: &signer,
        deployer: &signer,
        user: &signer,
    ) {
        let (_deployer_addr, user_addr) = setup_test(aptos_framework, deployer, user);

        // Test deposit
        vault::deposit(user, 5000);
        
        let balance = vault::get_user_balance(user_addr);
        assert!(balance == 5000, 1);
        
        let tvl = vault::get_tvl();
        assert!(tvl == 5000, 2);

        // Test withdraw
        vault::withdraw(user, 2000);
        
        let balance = vault::get_user_balance(user_addr);
        assert!(balance == 3000, 3);
        
        let tvl = vault::get_tvl();
        assert!(tvl == 3000, 4);
    }

    #[test(aptos_framework = @0x1, deployer = @kana_arb_suite, user = @0x123)]
    fun test_follow_unfollow(
        aptos_framework: &signer,
        deployer: &signer,
        user: &signer,
    ) {
        let (_deployer_addr, user_addr) = setup_test(aptos_framework, deployer, user);
        
        let leader_addr = @0x999;

        // Test follow
        vault::follow_leader(user, leader_addr);
        
        let (_, _, _, following) = vault::get_user_position(user_addr);
        assert!(following == leader_addr, 5);

        // Test unfollow
        vault::unfollow_leader(user);
        
        let (_, _, _, following) = vault::get_user_position(user_addr);
        assert!(following == @0x0, 6);
    }

    #[test(aptos_framework = @0x1, deployer = @kana_arb_suite, user = @0x123)]
    #[expected_failure(abort_code = 1, location = kana_arb_suite::vault)]
    fun test_withdraw_insufficient_balance(
        aptos_framework: &signer,
        deployer: &signer,
        user: &signer,
    ) {
        setup_test(aptos_framework, deployer, user);

        // Try to withdraw without deposit - should fail with E_VAULT_NOT_INITIALIZED
        vault::withdraw(user, 1000);
    }
}

