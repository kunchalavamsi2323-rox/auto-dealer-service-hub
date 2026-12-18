# AutoCare Delhi — six low-fidelity wireframes

These are structural wireframes; the responsive React UI is the high-fidelity implementation.

## 1. Home / overview
```text
┌───────────────┬──────────────────────────────────────────────┐
│ AutoCare      │ Vehicle care, made simple.              [AS] │
│ Overview      ├──────────────────────────────────────────────┤
│ My vehicles   │ Good afternoon, Vamsi .       [Book service]  │
│ Book service  │ ┌──────────┐ ┌──────────┐ ┌───────────────┐  │
│ History       │ │ Vehicles │ │ Records  │ │ Upcoming      │  │
│ Profile       │ └──────────┘ └──────────┘ └───────────────┘  │
│ Advisor       │ My vehicles                    View all      │
│               │ ┌────────────────┐ ┌────────────────┐        │
│ Help          │ │ Vehicle card   │ │ Vehicle card   │        │
│               │ └────────────────┘ └────────────────┘        │
└───────────────┴──────────────────────────────────────────────┘
```
## 2. Vehicle listing
```text
┌───────────────┬──────────────────────────────────────────────┐
│ Navigation    │ My vehicles                                  │
│               │ [Search registration/name] [Type] [Sort]     │
│               │ ┌──────────────────┐ ┌──────────────────┐    │
│               │ │ Image / fallback │ │ Image / fallback │    │
│               │ │ Name + reg.      │ │ Name + reg.      │    │
│               │ │ Odometer [Detail]│ │ Odometer [Detail]│    │
│               │ └──────────────────┘ └──────────────────┘    │
│               │ Showing results                     [Pages] │
└───────────────┴──────────────────────────────────────────────┘
```
## 3. Vehicle detail
```text
┌───────────────┬──────────────────────────────────────────────┐
│ Navigation    │ Vehicle name                    [Book]       │
│               │ ┌────────────────────┐ ┌───────────────────┐ │
│               │ │ Vehicle image      │ │ Service timeline  │ │
│               │ │ Vehicle information│ │ Date / service    │ │
│               │ │ Reg / type / km    │ │ Dealer / status   │ │
│               │ └────────────────────┘ └───────────────────┘ │
└───────────────┴──────────────────────────────────────────────┘
```
## 4. Multi-step booking form
```text
┌───────────────┬──────────────────────────────────────────────┐
│ Navigation    │ Book a service                               │
│               │ 1 Vehicle & centre ─ 2 Date & time ─ 3 Review│
│               │ ┌──────────────────────────────────────────┐ │
│               │ │ Vehicle select                           │ │
│               │ │ Service centre select                     │ │
│               │ │ Service type select                       │ │
│               │ │ Inline accessible validation              │ │
│               │ │ [Back]                         [Continue] │ │
│               │ └──────────────────────────────────────────┘ │
└───────────────┴──────────────────────────────────────────────┘
```
## 5. User profile
```text
┌───────────────┬──────────────────────────────────────────────┐
│ Navigation    │ My profile                                   │
│               │ ┌──────────────────────────────────────────┐ │
│               │ │ Avatar                                    │ │
│               │ │ Full name                                 │ │
│               │ │ Email                                     │ │
│               │ │ Mobile                                    │ │
│               │ │ City                                      │ │
│               │ │ [Save changes]                            │ │
│               │ └──────────────────────────────────────────┘ │
└───────────────┴──────────────────────────────────────────────┘
```
## 6. Admin / service advisor
```text
┌───────────────┬──────────────────────────────────────────────┐
│ Navigation    │ Operations overview                          │
│               │ ┌──────────┐ ┌──────────┐ ┌────────────────┐ │
│               │ │ Vehicles │ │ Centres  │ │ Requests       │ │
│               │ └──────────┘ └──────────┘ └────────────────┘ │
│               │ Appointment requests                         │
│               │ [Search] [Status] [Sort]                     │
│               │ ┌──────────────────────────────────────────┐ │
│               │ │ Request | Vehicle | Centre | Date | State│ │
│               │ └──────────────────────────────────────────┘ │
└───────────────┴──────────────────────────────────────────────┘
```
