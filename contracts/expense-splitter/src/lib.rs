#![no_std]

use soroban_sdk::{
    contract, contractimpl, contracttype, Address, Env, Map, Symbol, Vec, token,
};

#[contracttype]
#[derive(Clone)]
pub struct Expense {
    pub creator: Address,
    pub total_amount: i128,
    pub token: Address,
    pub participants: Vec<Address>,
    pub paid_status: Map<Address, bool>,
}

#[contract]
pub struct ExpenseSplitter;

#[contractimpl]
impl ExpenseSplitter {
    /// Creates a new expense to be split among participants.
    pub fn create_expense(
        env: Env,
        id: u64,
        total_amount: i128,
        token: Address,
        creator: Address,
        participants: Vec<Address>,
    ) {
        creator.require_auth();

        let mut paid_status = Map::new(&env);
        for p in participants.iter() {
            paid_status.set(p.clone(), false);
        }

        let expense = Expense {
            creator: creator.clone(),
            total_amount,
            token,
            participants,
            paid_status,
        };

        env.storage().persistent().set(&id, &expense);
        
        // Publish event
        env.events().publish((Symbol::new(&env, "create"), id), creator);
    }

    /// Allows a new participant to join an existing expense.
    pub fn join_expense(env: Env, id: u64, participant: Address) {
        participant.require_auth();

        let mut expense: Expense = env.storage().persistent().get(&id).expect("Expense not found");
        
        if expense.paid_status.contains_key(participant.clone()) {
            panic!("Participant already in expense");
        }

        expense.participants.push_back(participant.clone());
        expense.paid_status.set(participant.clone(), false);

        env.storage().persistent().set(&id, &expense);
        
        // Publish event
        env.events().publish((Symbol::new(&env, "join"), id), participant);
    }

    /// Participant pays their share.
    pub fn pay_expense(env: Env, id: u64, participant: Address) {
        participant.require_auth();

        let mut expense: Expense = env.storage().persistent().get(&id).expect("Expense not found");
        
        let paid = expense.paid_status.get(participant.clone()).unwrap_or(false);
        if paid {
            panic!("Already paid");
        }

        // Calculate amount per person
        let num_participants = expense.participants.len() as i128;
        let amount_per_person = expense.total_amount / num_participants;

        // Perform token transfer from participant to creator
        let token_client = token::Client::new(&env, &expense.token);
        token_client.transfer(&participant, &expense.creator, &amount_per_person);

        // Update status
        expense.paid_status.set(participant.clone(), true);
        env.storage().persistent().set(&id, &expense);
        
        // Publish event
        env.events().publish((Symbol::new(&env, "pay"), id), participant);
    }

    /// Retrieve expense details.
    pub fn get_expense(env: Env, id: u64) -> Expense {
        env.storage().persistent().get(&id).expect("Expense not found")
    }
}
