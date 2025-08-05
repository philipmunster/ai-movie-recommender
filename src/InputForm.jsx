export default function InputForm({ handleSubmit, formRef }) {
    return (
        <section className='input-form'>
            <form action={handleSubmit} ref={formRef}>
            <div className='form-item'>
                <label htmlFor='favorite'>What’s your favorite movie and why?</label>
                <textarea
                id='favorite'
                name='favorite'
                placeholder='The Shawshank Redemption. Because it taught me to never give up hope no matter how hard life gets'
                rows={5}
                required
                />
            </div>
            <div className='form-item'>
                <label htmlFor='new-or-classic'>Are you in the mood for something new or a classic?</label>
                <textarea
                id='new-or-classic'
                name='new-or-classic'
                placeholder='I want to watch movies that were released after 1990'
                rows={5}
                required
                />
            </div>
            <div className='form-item'>
                <label htmlFor='fun-or-serious'>Do you wanna have fun or do you want something serious?</label>
                <textarea
                id='fun-or-serious'
                name='fun-or-serious'
                placeholder='I want to watch something stupid and fun'
                rows={5}
                required
                />
            </div>
            <button>Let's Go</button>
            </form>
        </section>
    )
}